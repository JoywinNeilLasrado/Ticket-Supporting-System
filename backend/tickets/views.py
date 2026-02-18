from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Count, Avg, Q
from django.db.models.functions import TruncDate
from django.conf import settings
from .models import Ticket
from .serializers import TicketSerializer
import google.generativeai as genai
import json
import os

class TicketViewSet(viewsets.ModelViewSet):
    queryset = Ticket.objects.all().order_by('-created_at')
    serializer_class = TicketSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        status_param = self.request.query_params.get('status')
        priority_param = self.request.query_params.get('priority')
        category_param = self.request.query_params.get('category')
        search_param = self.request.query_params.get('search')

        if status_param:
            queryset = queryset.filter(status=status_param)
        if priority_param:
            queryset = queryset.filter(priority=priority_param)
        if category_param:
            queryset = queryset.filter(category=category_param)
        if search_param:
            queryset = queryset.filter(Q(title__icontains=search_param) | Q(description__icontains=search_param))
        
        return queryset

    @action(detail=False, methods=['get'])
    def stats(self, request):
        total_tickets = Ticket.objects.count()
        open_tickets = Ticket.objects.filter(status='open').count()
        
        # Avg tickets per day
        daily_counts = Ticket.objects.annotate(date=TruncDate('created_at')).values('date').annotate(count=Count('id')).aggregate(avg=Avg('count'))
        avg_tickets_per_day = daily_counts['avg'] or 0

        priority_breakdown = Ticket.objects.values('priority').annotate(count=Count('priority'))
        category_breakdown = Ticket.objects.values('category').annotate(count=Count('category'))

        data = {
            "total_tickets": total_tickets,
            "open_tickets": open_tickets,
            "avg_tickets_per_day": round(avg_tickets_per_day, 1),
            "priority_breakdown": {item['priority']: item['count'] for item in priority_breakdown},
            "category_breakdown": {item['category']: item['count'] for item in category_breakdown}
        }
        return Response(data)

    @action(detail=False, methods=['post'])
    def classify(self, request):
        description = request.data.get('description')
        if not description:
            return Response({"error": "Description required"}, status=status.HTTP_400_BAD_REQUEST)
        
        api_key = settings.LLM_API_KEY
        if not api_key:
             return Response({"suggested_category": "general", "suggested_priority": "medium", "warning": "LLM_API_KEY not set"}, status=200)

        try:
            print(f"DEBUG: Starting classification for description: {description[:50]}...")
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel('models/gemini-2.0-flash')
            
            prompt = f"""
            Analyze the following support ticket description and suggest a category and priority.
            
            Categories: billing, technical, account, general
            Priorities: low, medium, high, critical
            
            Description: "{description}"
            
            Return ONLY a valid JSON object with keys "suggested_category" and "suggested_priority". 
            Example response: {{"suggested_category": "technical", "suggested_priority": "high"}}
            """
            
            response = model.generate_content(prompt)
            
            # Check if response actually has text (not blocked)
            try:
                content = response.text.strip()
            except Exception as safety_err:
                print(f"DEBUG: Gemini response.text failed (possibly blocked or model error): {safety_err}")
                return Response({
                    "suggested_category": "general", 
                    "suggested_priority": "medium", 
                    "error": f"Model error or safety block: {str(safety_err)}"
                }, status=200)

            print(f"DEBUG: Gemini Raw Content: {content}")
            
            # Extract JSON
            if "{" in content and "}" in content:
                content = content[content.find("{"):content.rfind("}")+1]
            
            result = json.loads(content)
            return Response(result)
        except Exception as e:
            import traceback
            traceback.print_exc()
            print(f"Gemini API Error: {e}")
            return Response({"suggested_category": "general", "suggested_priority": "medium", "error": str(e)}, status=200)
