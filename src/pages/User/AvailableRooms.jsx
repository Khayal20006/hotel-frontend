import React, { useEffect, useState } from 'react';

import axios from "axios";

const instance = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export { instance as axios };


const AvailableRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await axios.get('/rooms/available'); // Backend endpoint
        setRooms(response.data);
      } catch (err) {
        setError('Otaqlar yüklənərkən xəta baş verdi.');
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  if (loading) return <div>Yüklənir...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Mövcud Otaqlar</h2>
      {rooms.length === 0 ? (
        <p>Hal-hazırda mövcud otaq yoxdur.</p>
      ) : (
        <ul>
          {rooms.map((room) => (
            <li key={room.id}>
              <strong>{room.name}</strong> — Qiymət: {room.price} AZN
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AvailableRooms;
