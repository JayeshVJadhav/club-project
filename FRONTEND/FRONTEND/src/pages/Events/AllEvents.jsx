import React, { useEffect, useState } from 'react';
import { getAllEvents, registerEvent, cancelEventRegistration } from '../../api/eventAPI';
import EventCard from '../../components/EventCard';
import Spinner from '../../components/Spinner';
import { toast } from '../../utils/toast';

const AllEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await getAllEvents();
      setEvents(res.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleRegister = async (id) => {
    try {
      await registerEvent(id);
      toast.success('Registered for event');
      fetchEvents();
    } catch (err) {
      toast.error('Failed to register');
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelEventRegistration(id);
      toast.success('Cancelled registration');
      fetchEvents();
    } catch (err) {
      toast.error('Failed to cancel');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">All Events</h2>
      {loading ? (
        <Spinner />
      ) : events.length === 0 ? (
        <p>No events available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {events.map(event => (
            <div key={event._id} className="border rounded shadow-md p-2">
              <EventCard event={event} />
              <div className="mt-2 flex justify-between">
                {!event.registered ? (
                  <button onClick={() => handleRegister(event._id)} className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
                    Join
                  </button>
                ) : (
                  <button onClick={() => handleCancel(event._id)} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllEvents;
