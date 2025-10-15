import { useState } from "react";

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");

  const stats = {
    hotels: 12,
    rooms: 89,
    myReservations: 3,
  };

  const hotels = [
    { id: 1, name: "Grand Hotel Baku", address: "Nizami St 4, Baku", stars: 5, rooms: 25 },
    { id: 2, name: "Park Inn", address: "Azadliq Ave 1, Baku", stars: 4, rooms: 18 },
  ];

  const rooms = [
    { id: 1, hotelName: "Grand Hotel Baku", roomNumber: 101, capacity: 2, price: 250, type: "VIP", isAvailable: true },
    { id: 2, hotelName: "Park Inn", roomNumber: 201, capacity: 2, price: 150, type: "STANDARD", isAvailable: true },
  ];

  const myReservations = [
    { id: 1, roomNumber: 101, hotelName: "Grand Hotel Baku", status: "CONFIRMED", checkInDate: "15.01.2025", checkOutDate: "18.01.2025", totalAmount: 540 },
    { id: 2, roomNumber: 201, hotelName: "Park Inn", status: "CONFIRMED", checkInDate: "20.01.2025", checkOutDate: "22.01.2025", totalAmount: 300 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              My Dashboard
            </h1>
            <p className="text-gray-600">Rezervasiyalarınızı və otelləri buradan izləyin</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all hover:scale-105">
            <p className="text-white/80 text-sm font-medium mb-1">Hotellər</p>
            <p className="text-3xl font-bold">{stats.hotels}</p>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all hover:scale-105">
            <p className="text-white/80 text-sm font-medium mb-1">Otaqlar</p>
            <p className="text-3xl font-bold">{stats.rooms}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all hover:scale-105">
            <p className="text-white/80 text-sm font-medium mb-1">Mənim Rezervasiyalarım</p>
            <p className="text-3xl font-bold">{stats.myReservations}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex flex-wrap gap-3 mb-6">
            {[
              { id: "overview", label: "Ümumi", icon: "📊" },
              { id: "hotels", label: "Hotellər", icon: "🏨" },
              { id: "rooms", label: "Otaqlar", icon: "🛏️" },
              { id: "myReservations", label: "Mənim Rezervasiyalarım", icon: "📅" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Axtar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
            />
          </div>

          {/* Tab Content */}
          <div className="overflow-x-auto">
            {/* Hotels Tab */}
            {activeTab === "hotels" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hotels.map((hotel) => (
                  <div key={hotel.id} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all">
                    <h3 className="font-bold text-lg">{hotel.name}</h3>
                    <p className="text-gray-600">{hotel.address}</p>
                    <p className="mt-2">⭐ {hotel.stars} | {hotel.rooms} otaq</p>
                  </div>
                ))}
              </div>
            )}

            {/* Rooms Tab */}
            {activeTab === "rooms" && (
              <table className="w-full overflow-hidden rounded-xl border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-4 px-6 text-left">Otaq №</th>
                    <th className="py-4 px-6 text-left">Hotel</th>
                    <th className="py-4 px-6 text-left">Tutum</th>
                    <th className="py-4 px-6 text-left">Qiymət</th>
                    <th className="py-4 px-6 text-left">Tip</th>
                    <th className="py-4 px-6 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room, idx) => (
                    <tr key={room.id} className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50`}>
                      <td className="py-4 px-6">#{room.roomNumber}</td>
                      <td className="py-4 px-6">{room.hotelName}</td>
                      <td className="py-4 px-6">{room.capacity} nəfər</td>
                      <td className="py-4 px-6">${room.price}</td>
                      <td className="py-4 px-6">{room.type}</td>
                      <td className="py-4 px-6">{room.isAvailable ? "Mövcuddur" : "Doludur"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {/* My Reservations Tab */}
            {activeTab === "myReservations" && (
              <table className="w-full overflow-hidden rounded-xl border border-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-4 px-6 text-left">Otaq №</th>
                    <th className="py-4 px-6 text-left">Hotel</th>
                    <th className="py-4 px-6 text-left">Tarix</th>
                    <th className="py-4 px-6 text-left">Məbləğ</th>
                    <th className="py-4 px-6 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myReservations.map((res, idx) => (
                    <tr key={res.id} className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50`}>
                      <td className="py-4 px-6">#{res.roomNumber}</td>
                      <td className="py-4 px-6">{res.hotelName}</td>
                      <td className="py-4 px-6">{res.checkInDate} - {res.checkOutDate}</td>
                      <td className="py-4 px-6 font-bold text-green-600">${res.totalAmount}</td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${
                          res.status === "CONFIRMED" ? "bg-green-100 text-green-700" :
                          "bg-gray-100 text-gray-700"
                        }`}>
                          {res.status === "CONFIRMED" ? "✓ Təsdiqlənib" : res.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
