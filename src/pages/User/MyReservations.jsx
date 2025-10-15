import React, { useEffect, useState } from 'react';
import { axios, useAuth } from '../../Context/AuthContext'; // Path düzgün olsun

const MyReservations = () => {
  const { user, loading } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState(null);
  const [loadingReservations, setLoadingReservations] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchReservations = async () => {
      try {
        const response = await axios.get(`/reservations/user/${user.id}`);
        setReservations(response.data);
      } catch (err) {
        setError('Rezervasiyalar yüklənərkən xəta baş verdi.');
      } finally {
        setLoadingReservations(false);
      }
    };

    fetchReservations();
  }, [user]);

  if (loading || loadingReservations) return <div>Yüklənir...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Rezervasiyalarım</h2>
      {reservations.length === 0 ? (
        <p>Hal-hazırda heç bir rezervasiyanız yoxdur.</p>
      ) : (
        <ul>
          {reservations.map((res) => (
            <li key={res.id}>
              <strong>{res.roomName}</strong> — Giriş: {new Date(res.startDate).toLocaleDateString()} — Çıxış: {new Date(res.endDate).toLocaleDateString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyReservations;
