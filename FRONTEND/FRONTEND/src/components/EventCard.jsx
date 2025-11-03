import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const banner = event.banner || '/src/assets/default-banner.jpg';
  return (
    <div className="border rounded shadow-md overflow-hidden w-full max-w-sm">
      <img src={banner} alt={event.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-xl font-semibold">{event.title}</h2>
        <p className="text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
        <p className="text-gray-700 mt-2">{event.description?.substring(0,100)}...</p>
        <Link to={`/events/${event._id}`} className="text-blue-600 mt-2 inline-block">View Details</Link>
      </div>
    </div>
  );
};

export default EventCard;
