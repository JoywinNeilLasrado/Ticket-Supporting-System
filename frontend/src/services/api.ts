import axios from 'axios';
import type { Ticket, CreateTicketData, UpdateTicketData, StatsData, ClassifyResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: `${API_URL}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getTickets = async (params?: any) => {
    const response = await api.get<any>('/tickets/', { params });
    // DRF pagination returns { results: [] }, handle both cases
    return Array.isArray(response.data) ? response.data : (response.data.results || []);
};

export const createTicket = async (data: CreateTicketData) => {
    const response = await api.post<Ticket>('/tickets/', data);
    return response.data;
};

export const updateTicket = async (id: number, data: UpdateTicketData) => {
    const response = await api.patch<Ticket>(`/tickets/${id}/`, data);
    return response.data;
};

export const getStats = async () => {
    const response = await api.get<StatsData>('/tickets/stats/');
    return response.data;
};

export const classifyTicket = async (description: string) => {
    const response = await api.post<ClassifyResponse>('/tickets/classify/', { description });
    return response.data;
};
