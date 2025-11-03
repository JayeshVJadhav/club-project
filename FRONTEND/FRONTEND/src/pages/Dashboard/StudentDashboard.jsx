import React, { useEffect, useState } from 'react';
import { getStudentEvents } from '../../api/studentAPI';
import EventCard from '../../components/EventCard';
import Spinner from '../../components/Spinner';

const StudentDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await getStudentEvents();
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
    <div>
      <h2 className="text-2xl font-bold mb-4">Events You Joined</h2>
      {loading ? (
        <Spinner />
      ) : events.length === 0 ? (
        <p>You haven't joined any events yet.</p>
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

export default StudentDashboard;
