import React, { useState } from 'react';
import { createTicket, classifyTicket } from '../services/api';

const TicketForm: React.FC<{ onTicketCreated: () => void }> = ({ onTicketCreated }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('general');
    const [priority, setPriority] = useState('medium');
    const [isClassifying, setIsClassifying] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleDescriptionBlur = async () => {
        if (!description.trim()) return;

        setIsClassifying(true);
        try {
            const result = await classifyTicket(description);
            if (result.suggested_category) setCategory(result.suggested_category);
            if (result.suggested_priority) setPriority(result.suggested_priority);
        } catch (error) {
            console.error("Classification failed", error);
        } finally {
            setIsClassifying(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createTicket({ title, description, category, priority });
            setTitle('');
            setDescription('');
            setCategory('general');
            setPriority('medium');
            onTicketCreated();
        } catch (error) {
            alert("Failed to create ticket");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card mb-4">
            <div className="card-header">Create New Ticket</div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Title</label>
                        <input
                            type="text"
                            className="form-control"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                            maxLength={200}
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            className="form-control"
                            rows={4}
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            onBlur={handleDescriptionBlur}
                            required
                        ></textarea>
                        {isClassifying && <div className="form-text text-primary">Analysing description with AI...</div>}
                    </div>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Category</label>
                            <select
                                className="form-select"
                                value={category}
                                onChange={e => setCategory(e.target.value)}
                            >
                                <option value="billing">Billing</option>
                                <option value="technical">Technical</option>
                                <option value="account">Account</option>
                                <option value="general">General</option>
                            </select>
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Priority</label>
                            <select
                                className="form-select"
                                value={priority}
                                onChange={e => setPriority(e.target.value)}
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                                <option value="critical">Critical</option>
                            </select>
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Ticket'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TicketForm;
