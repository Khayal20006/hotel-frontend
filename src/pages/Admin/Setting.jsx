import React, { useState, useEffect } from "react";
import axios from "axios";

const Setting = () => {
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [usersCount, setUsersCount] = useState(0);
  const [roomsCount, setRoomsCount] = useState(0);
  const [reservationsCount, setReservationsCount] = useState(0);
  const [gradientIndex, setGradientIndex] = useState(0);

  const adminEmail = "sharifovkhayal6@gmail.com";

  const gradients = [
    "from-indigo-500 via-purple-500 to-pink-500",
    "from-red-500 via-yellow-500 to-green-500",
    "from-blue-400 via-teal-400 to-cyan-400",
  ];

  useEffect(() => {
    // Dinamik API çağırışları
    const fetchData = async () => {
      try {
        const rooms = await axios.get("/rooms/getAllRooms");
        const reservations = await axios.get("/hotel/reservations/get-All-Reservations");
        setRoomsCount(rooms.data.length);
        setReservationsCount(reservations.data.length);
        setTotalRevenue(reservations.data.reduce((sum, r) => sum + r.amount, 0));
      } catch (err) {
        console.error(err);
      }
    };

    const fetchUsers = async () => {
      try {
        const users = await axios.get("/users/getAllUsers");
        setUsersCount(users.data.length);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
    fetchUsers();

    const interval = setInterval(() => {
      setGradientIndex((prev) => (prev + 1) % gradients.length);
    }, 3000); // gradient hər 3 saniyədə dəyişir

    return () => clearInterval(interval);
  }, []);

  const handleSendEmail = () => {
    const mailtoLink = `mailto:${adminEmail}?subject=Rezervasiya gəliri&body=Ümumi məbləğ: ${totalRevenue} AZN`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Admin greeting */}
      <div className={`p-6 rounded-2xl shadow-2xl text-white bg-gradient-to-r ${gradients[gradientIndex]} animate-pulse`}>
        <h2 className="text-3xl font-bold mb-2">Xəyal Admin, salam! Necəsiniz bu gün?</h2>
        <p className="text-lg">Dashboard-dakı məlumatlara buradan baxa bilərsiniz.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={`p-6 rounded-xl shadow-xl text-white bg-gradient-to-r ${gradients[gradientIndex]} animate-pulse flex flex-col justify-between`}>
          <div>
            <h3 className="text-xl font-semibold mb-2">Ümumi Gəlir</h3>
            <p className="text-2xl font-bold">{totalRevenue} AZN</p>
          </div>
          <button
            onClick={handleSendEmail}
            className="mt-4 py-3 w-full rounded-xl font-bold text-black bg-yellow-400 hover:bg-yellow-300 transition-transform transform hover:scale-105"
          >
            Pulun miqdarını Email-ə Göndər
          </button>
        </div>

        <div className={`p-6 rounded-xl shadow-xl text-white bg-gradient-to-r ${gradients[gradientIndex]} animate-pulse`}>
          <h3 className="text-xl font-semibold">İstifadəçilər</h3>
          <p className="text-2xl font-bold">{usersCount}</p>
        </div>

        <div className={`p-6 rounded-xl shadow-xl text-white bg-gradient-to-r ${gradients[gradientIndex]} animate-pulse`}>
          <h3 className="text-xl font-semibold">Otaqlar</h3>
          <p className="text-2xl font-bold">{roomsCount}</p>
        </div>

        <div className={`p-6 rounded-xl shadow-xl text-white bg-gradient-to-r ${gradients[gradientIndex]} animate-pulse`}>
          <h3 className="text-xl font-semibold">Rezervasiyalar</h3>
          <p className="text-2xl font-bold">{reservationsCount}</p>
        </div>
      </div>
    </div>
  );
};

export default Setting;
