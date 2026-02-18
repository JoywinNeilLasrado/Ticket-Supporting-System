import React, { useState } from 'react';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import StatsDashboard from './components/StatsDashboard';

const App: React.FC = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTicketCreated = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="container py-4">
      <header className="mb-4 border-bottom pb-2">
        <h1 className="h3 text-primary">Support Ticket System</h1>
      </header>

      <div className="row">
        <div className="col-md-12 mb-4">
          <StatsDashboard refreshTrigger={refreshTrigger} />
        </div>
      </div>

      <div className="row">
        <div className="col-md-4">
          <TicketForm onTicketCreated={handleTicketCreated} />
        </div>
        <div className="col-md-8">
          <TicketList refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </div>
  );
};

export default App;
