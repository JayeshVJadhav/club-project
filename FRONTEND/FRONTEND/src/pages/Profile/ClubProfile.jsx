import React, { useEffect, useState } from 'react';
import { getClubProfile } from '../../api/clubAPI';
import Spinner from '../../components/Spinner';

const ClubProfile = () => {
  const [club, setClub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getClubProfile();
        setClub(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <Spinner />;
  if (!club) return <p>Profile not found.</p>;

  return (
    <div className="max-w-md mx-auto border rounded p-6 shadow-md space-y-4">
      <h2 className="text-2xl font-bold">{club.name}</h2>
      <p><strong>Email:</strong> {club.email}</p>
      <p><strong>Description:</strong> {club.description}</p>
      {club.website && <p><strong>Website:</strong> <a href={club.website} target="_blank" className="text-blue-600 underline">{club.website}</a></p>}
    </div>
  );
};

export default ClubProfile;
