import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getEventDetails } from '../../api/eventAPI';
import Spinner from '../../components/Spinner';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await getEventDetails(id);
        setEvent(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  if (loading) return <Spinner />;
  if (!event) return <p>Event not found.</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h2 className="text-3xl font-bold">{event.title}</h2>
      <img src={event.banner || '/src/assets/default-banner.jpg'} alt={event.title} className="w-full h-64 object-cover rounded" />
      <p className="text-gray-700">{event.description}</p>
      <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
      <p><strong>Venue:</strong> {event.venue}</p>
      {event.registrationLink && (
        <a href={event.registrationLink} target="_blank" className="text-blue-600 underline">Register Here</a>
      )}
    </div>
  );
};

export default EventDetails;
