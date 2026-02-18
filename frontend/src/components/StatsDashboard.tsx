import React, { useEffect, useState } from 'react';
import { getStats } from '../services/api';
import type { StatsData } from '../types';

const StatsDashboard: React.FC<{ refreshTrigger: number }> = ({ refreshTrigger }) => {
    const [stats, setStats] = useState<StatsData | null>(null);

    useEffect(() => {
        getStats().then(setStats).catch(console.error);
    }, [refreshTrigger]);

    if (!stats) return <div>Loading stats...</div>;

    return (
        <div className="card mb-4">
            <div className="card-header">Statistics</div>
            <div className="card-body">
                <div className="row text-center">
                    <div className="col-md-4 mb-3">
                        <h3>{stats.total_tickets}</h3>
                        <small className="text-muted">Total Tickets</small>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h3>{stats.open_tickets}</h3>
                        <small className="text-muted">Open Tickets</small>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h3>{stats.avg_tickets_per_day}</h3>
                        <small className="text-muted">Avg/Day</small>
                    </div>
                </div>
                <hr />
                <div className="row">
                    <div className="col-md-6">
                        <h6>By Priority</h6>
                        <ul className="list-group list-group-flush">
                            {Object.entries(stats.priority_breakdown || {}).map(([key, val]) => (
                                <li key={key} className="list-group-item d-flex justify-content-between align-items-center">
                                    {key}
                                    <span className="badge bg-primary rounded-pill">{val as number}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="col-md-6">
                        <h6>By Category</h6>
                        <ul className="list-group list-group-flush">
                            {Object.entries(stats.category_breakdown || {}).map(([key, val]) => (
                                <li key={key} className="list-group-item d-flex justify-content-between align-items-center">
                                    {key}
                                    <span className="badge bg-secondary rounded-pill">{val as number}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatsDashboard;
