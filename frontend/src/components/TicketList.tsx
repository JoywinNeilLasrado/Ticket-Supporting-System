import React, { useEffect, useState, useCallback } from 'react';
import { getTickets, updateTicket } from '../services/api';
import type { Ticket } from '../types';

const TicketList: React.FC<{ refreshTrigger: number }> = ({ refreshTrigger }) => {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [filters, setFilters] = useState({
        status: '',
        priority: '',
        category: '',
        search: ''
    });

    const fetchTickets = useCallback(async () => {
        try {
            const params: any = {};
            if (filters.status) params.status = filters.status;
            if (filters.priority) params.priority = filters.priority;
            if (filters.category) params.category = filters.category;
            if (filters.search) params.search = filters.search;

            const data = await getTickets(params);
            setTickets(data);
        } catch (error) {
            console.error("Failed to fetch tickets", error);
        }
    }, [filters]);

    useEffect(() => {
        fetchTickets();
    }, [fetchTickets, refreshTrigger]);

    const handleStatusChange = async (id: number, newStatus: string) => {
        try {
            await updateTicket(id, { status: newStatus });
            fetchTickets();
        } catch (error) {
            alert("Failed to update status");
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                Ticket List
                <div className="row g-2 mt-2">
                    <div className="col-md-3">
                        <input
                            type="text"
                            className="form-control form-control-sm"
                            placeholder="Search..."
                            value={filters.search}
                            onChange={e => setFilters({ ...filters, search: e.target.value })}
                        />
                    </div>
                    <div className="col-md-3">
                        <select className="form-select form-select-sm" onChange={e => setFilters({ ...filters, status: e.target.value })}>
                            <option value="">All Status</option>
                            <option value="open">Open</option>
                            <option value="in_progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <select className="form-select form-select-sm" onChange={e => setFilters({ ...filters, priority: e.target.value })}>
                            <option value="">All Priorities</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="critical">Critical</option>
                        </select>
                    </div>
                    <div className="col-md-3">
                        <select className="form-select form-select-sm" onChange={e => setFilters({ ...filters, category: e.target.value })}>
                            <option value="">All Categories</option>
                            <option value="billing">Billing</option>
                            <option value="technical">Technical</option>
                            <option value="account">Account</option>
                            <option value="general">General</option>
                        </select>
                    </div>
                </div>
            </div>
            <div className="card-body">
                {tickets.length === 0 ? (
                    <p className="text-center text-muted">No tickets found.</p>
                ) : (
                    <div className="list-group">
                        {tickets.map(ticket => (
                            <div key={ticket.id} className="list-group-item list-group-item-action">
                                <div className="d-flex w-100 justify-content-between">
                                    <h5 className="mb-1">{ticket.title}</h5>
                                    <small>{ticket.created_at ? new Date(ticket.created_at).toLocaleString() : 'N/A'}</small>
                                </div>
                                <p className="mb-1 text-truncate" style={{ maxWidth: '80%' }}>{ticket.description}</p>
                                <div className="d-flex justify-content-between align-items-center mt-2">
                                    <div>
                                        <span className={`badge bg-${ticket.priority === 'critical' ? 'danger' : ticket.priority === 'high' ? 'warning' : 'info'} me-2`}>
                                            {(ticket.priority || 'MEDIUM').toUpperCase()}
                                        </span>
                                        <span className="badge bg-secondary">{ticket.category}</span>
                                    </div>
                                    <select
                                        className="form-select form-select-sm"
                                        style={{ width: '150px' }}
                                        value={ticket.status}
                                        onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                                    >
                                        <option value="open">Open</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="resolved">Resolved</option>
                                        <option value="closed">Closed</option>
                                    </select>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TicketList;
