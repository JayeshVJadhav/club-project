import React, { useEffect, useState } from 'react';
import { getStudentProfile } from '../../api/studentAPI';
import Spinner from '../../components/Spinner';

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await getStudentProfile();
        setStudent(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <Spinner />;
  if (!student) return <p>Profile not found.</p>;

  return (
    <div className="max-w-md mx-auto border rounded p-6 shadow-md space-y-4">
      <h2 className="text-2xl font-bold">{student.name}</h2>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Year:</strong> {student.year}</p>
    </div>
  );
};

export default StudentProfile;
