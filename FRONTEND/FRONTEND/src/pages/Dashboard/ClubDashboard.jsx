import React, { useEffect, useState } from 'react';
import { getClubEvents } from '../../api/clubAPI';
import EventCard from '../../components/EventCard';
import Spinner from '../../components/Spinner';
import { Link } from 'react-router-dom';

const ClubDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await getClubEvents();
        setEvents(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Your Events</h2>
        <Link to="/events/add" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Add New Event
        </Link>
      </div>

      {loading ? (
        <Spinner />
      ) : events.length === 0 ? (
        <p>No events created yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {events.map(event => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ClubDashboard;
