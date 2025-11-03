import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import { getAllEvents } from '../api/eventAPI';
import Spinner from '../components/Spinner';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await getAllEvents({ limit: 6 }); // Fetch latest 6 events
        setEvents(res.data);
      } catch (err) {
        console.error('Failed to fetch events', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white rounded-lg p-10 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to College Club Management</h1>
        <p className="text-lg mb-6">Explore events, join clubs, and participate in exciting activities on campus!</p>
        <Link 
          to="/events" 
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded hover:bg-gray-200"
        >
          Explore Events
        </Link>
      </section>

      {/* Featured Events */}
      <section className="container mx-auto">
        <h2 className="text-2xl font-bold mb-6">Featured Events</h2>
        {loading ? (
          <Spinner />
        ) : events.length === 0 ? (
          <p>No events available at the moment.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {events.map(event => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
