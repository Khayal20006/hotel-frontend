import React, { useEffect, useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell,
} from "recharts";
import { Activity } from "lucide-react";
import api from "../api/axiosConfig";

interface Reservation {
  id: number;
  checkInDate: string;
  totalAmount: number;
}

export default function AddAnalytics() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const months = ["Yan","Fev","Mar","Apr","May","İyn","İyl","Avq","Sen","Okt","Noy","Dek"];

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const res = await api.get("/hotel/reservations/get-All-Reservations");
        setReservations(res.data || []);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.status === 401 ? "Unauthorized: Admin token lazımdır!" : "Rezervasiyalar yüklənə bilmədi.");
      } finally { setLoading(false); }
    };
    fetchReservations();
  }, []);

  const totalRevenue = useMemo(() => reservations.reduce((acc, r) => acc + (r.totalAmount || 0), 0), [reservations]);

  const rawMonthlyData = useMemo(() => {
    const dataMap = new Map(months.map((m) => [m, 0]));
    reservations.forEach((r) => {
      const date = new Date(r.checkInDate);
      const monthIndex = date.getMonth();
      const income = r.totalAmount || 0;
      dataMap.set(months[monthIndex], (dataMap.get(months[monthIndex]) || 0) + income);
    });
    return months.map((m) => ({ month: m, income: dataMap.get(m) || 0 }));
  }, [reservations]);

  const [animatedData, setAnimatedData] = useState(rawMonthlyData.map(d => ({ ...d, income: 0 })));

  // ✅ Smooth Growing Bars Animation
  useEffect(() => {
    let frame = 0;
    const frames = 60; // frames for animation
    const interval = 15; // ms per frame

    const animation = setInterval(() => {
      frame++;
      setAnimatedData(prev =>
        rawMonthlyData.map((d, i) => {
          const target = d.income;
          const increment = target / frames;
          return {
            ...d,
            income: Math.min(prev[i].income + increment, target),
          };
        })
      );
      if (frame >= frames) clearInterval(animation);
    }, interval);

    return () => clearInterval(animation);
  }, [rawMonthlyData]);

  const maxIncome = Math.max(...rawMonthlyData.map(d => d.income), 1);

  const getBarColor = (value: number) => {
    const percent = value / maxIncome;
    if (percent < 0.3) return "#818cf8";
    if (percent < 0.6) return "#a78bfa";
    if (percent < 0.9) return "#f472b6";
    return "#f43f5e";
  };

  if (loading) return <div className="flex justify-center items-center h-64 text-slate-400 font-semibold">Yüklənir...</div>;
  if (error) return <div className="bg-red-900/30 border border-red-500/50 text-red-300 p-4 rounded-lg text-center">⚠️ {error}</div>;

  return (
    <div className="space-y-8 p-4">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <Activity className="text-indigo-400 animate-spin" size={36} /> 
          Aylıq Gəlir Analitikası
        </h2>

        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold px-8 py-4 rounded-2xl shadow-2xl hover:scale-105 transition-transform text-center">
          <span className="text-sm opacity-90 block">Total Gəlir</span>
          <span className="text-4xl">${totalRevenue.toLocaleString()}</span>
        </div>
      </div>

      <div className="bg-slate-800 p-6 rounded-3xl shadow-2xl border border-slate-700">
        <ResponsiveContainer width="100%" height={450}>
          <BarChart data={animatedData} margin={{ top: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="4 4" stroke="#475569" />
            <XAxis dataKey="month" stroke="#cbd5e1" />
            <YAxis stroke="#cbd5e1" />
            <Tooltip
              contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #334155", borderRadius: "12px" }}
              labelStyle={{ color: "#f8fafc", fontWeight: 600 }}
              itemStyle={{ color: "#818cf8", fontWeight: 700 }}
            />
            <Bar dataKey="income" radius={[12, 12, 0, 0]} barSize={50}>
              {animatedData.map((d, i) => (
                <Cell key={i} fill={getBarColor(d.income)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
