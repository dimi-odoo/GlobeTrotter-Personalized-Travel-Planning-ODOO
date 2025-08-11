import React, { useEffect, useState } from 'react';
import { apiFetch } from '../../utils/api';

interface TripsListProps {
  onNavigate: (screen: any) => void;
}

interface Trip {
  id: number;
  name: string;
  start_date?: string;
  end_date?: string;
}

const TripsList: React.FC<TripsListProps> = ({ onNavigate }) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiFetch<Trip[]>('/api/trips/');
        setTrips(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load trips');
      }
    })();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">Your Trips</h1>
      {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
      <ul className="space-y-2">
        {trips.map((t) => (
          <li key={t.id} className="p-3 bg-white rounded shadow">
            <div className="font-medium">{t.name}</div>
            <div className="text-sm text-gray-600">
              {t.start_date} - {t.end_date}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TripsList;
