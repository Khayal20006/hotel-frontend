import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Users, Home, ClipboardList, BarChart3, Search, TrendingUp, ChevronUp, ChevronDown, Hotel, Bed, DownloadCloud, RefreshCcw, Settings, Bell, Menu, X, Filter, Calendar, DollarSign, Activity, Plus, Edit, Trash2, Eye, LogOut, Shield } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, AreaChart, Area, LineChart, Line } from "recharts";
import api from "../../api/axiosConfig";
import PremiumAnalytics from "src/Components/Analytics";
import { Settings as SettingsIcon } from "lucide-react"
import Setting from "../Admin/Setting";


const COLORS = ["#10B981", "#EF4444", "#FBBF24", "#60A5FA", "#A855F7", "#EC4899"];
const GRADIENTS = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
];

function formatDate(d) {
  if (!d) return "-";
  try {
    const dt = new Date(d);
    if (isNaN(dt)) return String(d);
    return dt.toLocaleDateString('az-AZ', { day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch (e) { return String(d); }
}

function StatusPill({ status }) {
  const st = (status || "UNKNOWN").toString().toLowerCase();
  const styles = {
    active: { bg: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '#10B98160' },
    inactive: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', border: '#EF444460' },
    pending: { bg: 'rgba(251, 191, 36, 0.15)', color: '#FBBF24', border: '#FBBF2460' },
    confirmed: { bg: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '#10B98160' },
    canceled: { bg: 'rgba(100, 116, 139, 0.15)', color: '#94A3B8', border: '#94A3B860' },
    cancelled: { bg: 'rgba(100, 116, 139, 0.15)', color: '#94A3B8', border: '#94A3B860' },
    available: { bg: 'rgba(16, 185, 129, 0.15)', color: '#10B981', border: '#10B98160' },
    occupied: { bg: 'rgba(249, 115, 22, 0.15)', color: '#F97316', border: '#F9731660' },
    maintenance: { bg: 'rgba(168, 85, 247, 0.15)', color: '#A855F7', border: '#A855F760' },
  };
  
  const style = styles[st] || styles.inactive;
  
  return (
    <span style={{
      background: style.bg,
      color: style.color,
      padding: '6px 14px',
      borderRadius: 20,
      fontWeight: 700,
      fontSize: 11,
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      border: `1px solid ${style.border}`,
      display: 'inline-block'
    }}>
      {st}
    </span>
  );
}

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [users, setUsers] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [reservations, setReservations] = useState([]);

  const [tab, setTab] = useState('overview');
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const fetchAll = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [uRes, hRes, rRes, resvRes] = await Promise.all([
        api.get('/hotel/users').catch(() => ({ data: [] })),
        api.get('/hotel/getAllHotels').catch(() => ({ data: [] })),
        api.get('/rooms').catch(() => ({ data: [] })),
        api.get('/hotel/reservations/get-All-Reservations').catch(() => ({ data: [] })),
      ]);

      setUsers(uRes.data || []);
      setHotels(hRes.data || []);
      setRooms(rRes.data || []);
      setReservations(resvRes.data || []);
    } catch (err) {
      console.error(err);
      setError('Serverdan məlumat yükləmək mümkün olmadı');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const stats = useMemo(() => {
    const totalRevenue = reservations.reduce((sum, r) => sum + (r.totalAmount || 0), 0);
    console.log('Total Revenue:', totalRevenue);
    const activeReservations = reservations.filter(r => {
      const st = (r.status || '').toLowerCase();
      return st === 'confirmed' || st === 'pending';
    }).length;
    const availableRooms = rooms.filter(r => r.isAvailable !== false).length;
    const activeUsers = users.filter(u => u.enabled || u.active).length;
    
    return [
      { 
        id: 'total-users', 
        title: 'İstifadəçilər', 
        value: users.length,
        subtitle: `${activeUsers} aktiv`,
        icon: <Users size={22} />, 
        gradient: GRADIENTS[0],
        color: '#667eea'
      },
      { 
        id: 'total-hotels', 
        title: 'Hotellər', 
        value: hotels.length,
        subtitle: 'Ümumi sayı',
        icon: <Hotel size={22} />, 
        gradient: GRADIENTS[1],
        color: '#f5576c'
      },
      { 
        id: 'available-rooms', 
        title: 'Otaqlar', 
        value: rooms.length,
        subtitle: `${availableRooms} mövcud`,
        icon: <Bed size={22} />, 
        gradient: GRADIENTS[2],
        color: '#00f2fe'
      },
      { 
        id: 'active-reservations', 
        title: 'Rezervasiyalar', 
        value: reservations.length,
        subtitle: `${activeReservations} aktiv`,
        icon: <ClipboardList size={22} />, 
        gradient: GRADIENTS[3],
        color: '#38f9d7'
      },
      { 
        id: 'total-revenue', 
        title: 'Ümumi Gəlir', 
        value: `${(totalRevenue)}₼`,
        subtitle: 'Bu ay',
        icon: <DollarSign size={22} />, 
        gradient: GRADIENTS[4],
        color: '#fee140'
      },
    ];
  }, [users, hotels, rooms, reservations]);

  const pieData = useMemo(() => {
    const active = users.filter(u => u.enabled || u.active).length;
    const inactive = users.length - active;
    
    return [
      { name: 'Aktiv', value: active },
      { name: 'Qeyri-Aktiv', value: inactive },
    ].filter(d => d.value > 0);
  }, [users]);

  
  const revenueData = useMemo(() => {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthReservations = reservations.filter(r => {
        if (!r.checkInDate) return false;
        const rd = new Date(r.checkInDate);
        return rd.getMonth() === d.getMonth() && rd.getFullYear() === d.getFullYear();
      });
      
      months.push({
        label: d.toLocaleString('az-AZ', { month: 'short' }),
        revenue: monthReservations.reduce((sum, r) => sum + (r.totalAmount || r.totalPrice || 0), 0),
        reservations: monthReservations.length
      });
    }
    return months;
  }, [reservations]);
      
  const currentData = useMemo(() => {
    switch(tab) {
      case 'hotels': return hotels;
      case 'rooms': return rooms;
      case 'reservations': return reservations;
      case 'users': return users;
      default: return [];
    }
  }, [tab, users, hotels, rooms, reservations]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = currentData.filter(item => {
      if (!q) return true;
      return Object.keys(item).some(k => {
        const v = item[k];
        if (v === null || v === undefined) return false;
        if (typeof v === 'object') {
          return Object.values(v).some(subV => 
            String(subV).toLowerCase().includes(q)
          );
        }
        return String(v).toLowerCase().includes(q);
      });
    });

    return [...filtered].sort((a, b) => {
      let aVal = a[sortKey];
      let bVal = b[sortKey];
      
      if (aVal === null || aVal === undefined) aVal = '';
      if (bVal === null || bVal === undefined) bVal = '';
      
      aVal = aVal.toString().toLowerCase();
      bVal = bVal.toString().toLowerCase();
      
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      return 0;
    });
  }, [currentData, search, sortKey, sortDir]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  function toggleSort(key) {
    if (sortKey === key) setSortDir(prev => prev === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  }

  function exportCSV() {
    if (currentData.length === 0) return alert('Export üçün məlumat yoxdur');
    
    const arr = currentData.map(obj => {
      const flat = {};
      Object.keys(obj).forEach(k => {
        const v = obj[k];
        flat[k] = typeof v === 'object' ? JSON.stringify(v) : v;
      });
      return flat;
    });

    const keys = Object.keys(arr[0]);
    const csv = [keys.join(',')].concat(
      arr.map(r => keys.map(k => '"' + (r[k] ?? '').toString().replace(/"/g, '""') + '"').join(','))
    ).join('\n');
    
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tab}_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const NavItem = ({ id, icon, label, active, badge }) => (
    <div
      onClick={() => { 
        setTab(id); 
        setPage(1); 
        setSearch(''); 
        setSortKey('id'); 
        setSortDir('desc'); 
      }}
      style={{
        padding: '12px 16px',
        margin: '4px 0',
        borderRadius: 10,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: active ? 'rgba(102, 126, 234, 0.15)' : 'transparent',
        color: active ? '#667eea' : '#94A3B8',
        fontWeight: active ? 700 : 500,
        fontSize: 14,
        transition: 'all 0.2s ease',
        border: active ? '1px solid rgba(102, 126, 234, 0.3)' : '1px solid transparent',
      }}
      onMouseEnter={(e) => {
        if (!active) {
          e.currentTarget.style.background = 'rgba(100, 116, 139, 0.1)';
          e.currentTarget.style.transform = 'translateX(4px)';
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          e.currentTarget.style.background = 'transparent';
          e.currentTarget.style.transform = 'translateX(0)';
        }
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {icon}
        <span>{label}</span>
      </div>
      {badge && (
        <span style={{
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: '#fff',
          padding: '2px 8px',
          borderRadius: 10,
          fontSize: 11,
          fontWeight: 700
        }}>
          {badge}
        </span>
      )}
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      color: '#E2E8F0',
      fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
      display: 'flex',
      overflow: 'hidden'
    }}>
      
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? 260 : 0,
        background: '#1E293B',
        borderRight: '1px solid rgba(51, 65, 85, 0.5)',
        padding: sidebarOpen ? '20px 12px' : '20px 0',
        transition: 'all 0.3s ease',
        overflow: 'hidden',
        boxShadow: '4px 0 24px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Shield size={20} color="#fff" strokeWidth={2.5} />
            </div>
            <h2 style={{
              margin: 0,
              fontSize: 22,
              fontWeight: 900,
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.5px'
            }}>
              Hotel CRM
            </h2>
          </div>
          <p style={{ margin: '0 0 0 46px', color: '#64748B', fontSize: 11, fontWeight: 600 }}>Admin Panel v4.0</p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', paddingRight: 4 }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ 
              color: '#64748B', 
              fontSize: 10, 
              fontWeight: 700, 
              marginBottom: 10, 
              letterSpacing: '1px', 
              paddingLeft: 4,
              textTransform: 'uppercase'
            }}>
              Dashboard
            </div>
            <NavItem id="overview" icon={<BarChart3 size={18} />} label="Ümumi Baxış" active={tab === 'overview'} />
            <NavItem id="analytics" icon={<Activity size={18} />} label="Analitika" active={tab === 'analytics'} />
          </div>

          <div style={{ marginBottom: 20 }}>
            <div style={{ 
              color: '#64748B', 
              fontSize: 10, 
              fontWeight: 700, 
              marginBottom: 10, 
              letterSpacing: '1px', 
              paddingLeft: 4,
              textTransform: 'uppercase'
            }}>
              İdarəetmə
            </div>
            <NavItem 
              id="users" 
              icon={<Users size={18} />} 
              label="İstifadəçilər" 
              active={tab === 'users'}
              badge={users.length || null}
            />
            <NavItem 
              id="hotels" 
              icon={<Hotel size={18} />} 
              label="Hotellər" 
              active={tab === 'hotels'}
              badge={hotels.length || null}
            />
            <NavItem 
              id="rooms" 
              icon={<Bed size={18} />} 
              label="Otaqlar" 
              active={tab === 'rooms'}
              badge={rooms.length || null}
            />
            <NavItem 
              id="reservations" 
              icon={<ClipboardList size={18} />} 
              label="Rezervasiyalar" 
              active={tab === 'reservations'}
              badge={reservations.filter(r => (r.status || '').toLowerCase() === 'pending').length || null}
            />
          </div>

        <div>
  <div
    style={{
      color: '#64748B',
      fontSize: 10,
      fontWeight: 700,
      marginBottom: 10,
      letterSpacing: '1px',
      paddingLeft: 4,
      textTransform: 'uppercase',
    }}
  >
    Sistem
  </div>
<NavItem
  id="setting"
  icon={
    <Settings
      size={18}
      style={{
        transition: "0.3s",
        color: tab === "setting" ? "#8A2BE2" : "#64748B",
      }}
    />
  }
  label={
    <span
      style={{
        background:
          tab === "setting"
            ? "linear-gradient(90deg, #8A2BE2, #221d67ff, #FF00FF)"
            : "transparent",
        WebkitBackgroundClip: tab === "setting" ? "text" : "none",
        color: tab === "setting" ? "transparent" : "#64748B",
        fontWeight: 700,
        transition: "0.3s",
        padding: "2px 4px",
        borderRadius: 4,
      }}
    >
      Tənzimləmələr
    </span>
  }
  active={tab === "setting"}
  style={{
    cursor: "pointer",
    padding: "8px 12px",
    borderRadius: 8,
    transition: "0.3s",
    backgroundColor:
      tab === "setting" ? "rgba(138, 43, 226, 0.1)" : "transparent",
    display: "flex",
    alignItems: "center",
    gap: 8,
  }}
  onClick={() => setTab("setting")}  
/>

</div>

        </div>

        <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid rgba(51, 65, 85, 0.5)' }}>
          <div style={{
            padding: 12,
            background: 'rgba(102, 126, 234, 0.1)',
            borderRadius: 10,
            border: '1px solid rgba(102, 126, 234, 0.2)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 700,
                color: '#fff'
              }}>
                A
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 13 }}>Admin</div>
                <div style={{ color: '#64748B', fontSize: 10 }}>admin@hotel.az</div>
              </div>
            </div>
            <button
              onClick={() => alert('Çıxış funksiyası')}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: 8,
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#EF4444',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
              }}
            >
              <LogOut size={14} />
              Çıxış
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: 'auto', padding: 20, background: '#0F172A' }}>
        
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 16
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                padding: 10,
                borderRadius: 10,
                background: '#1E293B',
                border: '1px solid rgba(51, 65, 85, 0.8)',
                color: '#E2E8F0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#334155';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#1E293B';
              }}
            >
              <Menu size={20} />
            </button>
            <div>
              <h1 style={{
                margin: 0,
                fontSize: 28,
                fontWeight: 900,
                color: '#F8FAFC',
                letterSpacing: '-0.5px'
              }}>
                {tab === 'overview' && 'Ümumi Baxış'}
                {tab === 'analytics' && 'Analitika'}
                {tab === 'users' && 'İstifadəçilər'}
                {tab === 'hotels' && 'Hotellər'}
                {tab === 'rooms' && 'Otaqlar'}
                {tab === 'reservations' && 'Rezervasiyalar'}
                {tab === 'settings' && 'Tənzimləmələr'}
              </h1>
              <p style={{ margin: '2px 0 0 0', color: '#64748B', fontSize: 13 }}>
                {new Date().toLocaleDateString('az-AZ', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              onClick={fetchAll}
              disabled={isLoading}
              style={{
                padding: '10px 18px',
                borderRadius: 10,
                background: '#1E293B',
                border: '1px solid rgba(51, 65, 85, 0.8)',
                color: '#E2E8F0',
                display: 'flex',
                gap: 8,
                alignItems: 'center',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                fontWeight: 600,
                fontSize: 14,
                transition: 'all 0.2s ease',
                opacity: isLoading ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!isLoading) e.currentTarget.style.background = '#334155';
              }}
              onMouseLeave={(e) => {
                if (!isLoading) e.currentTarget.style.background = '#1E293B';
              }}
            >
              <RefreshCcw size={16} style={{ animation: isLoading ? 'spin 1s linear infinite' : 'none' }} />
              Yenilə
            </button>
            {tab !== 'overview' && tab !== 'analytics' && tab !== 'settings' && (
              <button
                onClick={exportCSV}
                style={{
                  padding: '10px 18px',
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  border: 'none',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 14,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(102, 126, 234, 0.3)';
                }}
              >
                <DownloadCloud size={16} />
                Export
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
          marginBottom: 24
        }}>
          {stats.map((s) => (
            <div
              key={s.id}
              style={{
                background: '#1E293B',
                padding: 20,
                borderRadius: 16,
                border: '1px solid rgba(51, 65, 85, 0.5)',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.4)';
                e.currentTarget.style.borderColor = s.color + '60';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(51, 65, 85, 0.5)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: -30,
                right: -30,
                width: 100,
                height: 100,
                background: s.gradient,
                opacity: 0.08,
                borderRadius: '50%',
                filter: 'blur(30px)'
              }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ color: '#94A3B8', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {s.title}
                  </div>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: s.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 4px 12px ${s.color}40`
                  }}>
                    {React.cloneElement(s.icon, { color: '#fff', strokeWidth: 2.5 })}
                  </div>
                </div>
                
                <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 6, color: '#F8FAFC' }}>
                  {isLoading ? '...' : s.value}
                </div>
                
                <div style={{ color: '#64748B', fontSize: 12 }}>
                  {s.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overview Dashboard */}
        {tab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 20 }}>
            
            {/* Revenue Chart */}
            <div style={{
              background: '#1E293B',
              borderRadius: 16,
              padding: 20,
              border: '1px solid rgba(51, 65, 85, 0.5)'
            }}>
              <h3 style={{
                margin: '0 0 16px 0',
                fontSize: 16,
                fontWeight: 700,
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <TrendingUp size={18} color="#667eea" />
                Aylıq Gəlir Dinamikası
              </h3>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="label" stroke="#64748B" style={{ fontSize: 12 }} />
                  <YAxis stroke="#64748B" style={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#1E293B', 
                      border: '1px solid #334155',
                      borderRadius: 10,
                      color: '#E2E8F0',
                      fontSize: 13
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#667eea" 
                    strokeWidth={2.5}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* User Status Pie */}
            <div style={{
              background: '#1E293B',
              borderRadius: 16,
              padding: 20,
              border: '1px solid rgba(51, 65, 85, 0.5)'
            }}>
              <h3 style={{
                margin: '0 0 16px 0',
                fontSize: 16,
                fontWeight: 700,
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <Users size={18} color="#667eea" />
                İstifadəçi Statusu
              </h3>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie 
                    data={pieData} 
                    dataKey="value" 
                    nameKey="name" 
                    cx="50%" 
                    cy="50%" 
                    outerRadius={80}
                    innerRadius={50}
                    label={({name, percent}) => `${name} ${(percent*100).toFixed(0)}%`}
                    labelStyle={{ fill: '#E2E8F0', fontWeight: 700, fontSize: 11 }}
                  >
                    {pieData.map((entry, idx) => (
                      <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      background: '#1E293B', 
                      border: '1px solid #334155',
                      borderRadius: 10,
                      color: '#E2E8F0',
                      fontSize: 13
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-around', 
                marginTop: 16,
                padding: '12px 0',
                borderTop: '1px solid rgba(51, 65, 85, 0.5)'
              }}>
                {pieData.map((d, idx) => (
                  <div key={idx} style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: COLORS[idx] }}>{d.value}</div>
                    <div style={{ fontSize: 11, color: '#64748B', marginTop: 4 }}>{d.name}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Reservations */}
            <div style={{
              background: '#1E293B',
              borderRadius: 16,
              padding: 20,
              border: '1px solid rgba(51, 65, 85, 0.5)',
              gridColumn: 'span 2'
            }}>
              <h3 style={{
                margin: '0 0 16px 0',
                fontSize: 16,
                fontWeight: 700,
                color: '#F8FAFC',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <ClipboardList size={18} color="#667eea" />
                Aylıq Rezervasiya Statistikası
              </h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={revenueData}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#43e97b" />
                      <stop offset="100%" stopColor="#38f9d7" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="label" stroke="#64748B" style={{ fontSize: 12 }} />
                  <YAxis stroke="#64748B" style={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      background: '#1E293B', 
                      border: '1px solid #334155',
                      borderRadius: 10,
                      color: '#E2E8F0',
                      fontSize: 13
                    }} 
                  />
                  <Bar 
                    dataKey="reservations" 
                    fill="url(#barGradient)" 
                    radius={[10, 10, 0, 0]}
                    maxBarSize={50}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Data Tables */}
        {(tab === 'users' || tab === 'hotels' || tab === 'rooms' || tab === 'reservations') && (
          <div style={{
            background: '#1E293B',
            borderRadius: 16,
            padding: 20,
            border: '1px solid rgba(51, 65, 85, 0.5)'
          }}>
            
            {/* Search & Controls */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 20,
              flexWrap: 'wrap',
              gap: 12
            }}>
              <div style={{ position: 'relative', flex: 1, minWidth: 280, maxWidth: 400 }}>
                <Search size={16} style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748B'
                }} />
                <input
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                  placeholder={`Axtarış...`}
                  style={{
                    padding: '11px 16px 11px 42px',
                    width: '100%',
                    borderRadius: 10,
                    background: '#0F172A',
                    border: '1px solid rgba(51, 65, 85, 0.8)',
                    color: '#E2E8F0',
                    fontSize: 13,
                    transition: 'all 0.2s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#667eea';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(51, 65, 85, 0.8)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <select
                  value={pageSize}
                  onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
                  style={{
                    padding: '11px 16px',
                    borderRadius: 10,
                    background: '#0F172A',
                    color: '#E2E8F0',
                    border: '1px solid rgba(51, 65, 85, 0.8)',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    outline: 'none'
                  }}
                >
                  {[5, 10, 20, 50].map(n => (
                    <option value={n} key={n}>{n} / səhifə</option>
                  ))}
                </select>

                <button
                  onClick={() => alert('Yeni element əlavə et')}
                  style={{
                    padding: '11px 18px',
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    border: 'none',
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: 13,
                    display: 'flex',
                    gap: 6,
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(102, 126, 234, 0.3)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(102, 126, 234, 0.3)';
                  }}
                >
                  <Plus size={16} />
                  Yeni
                </button>
              </div>
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'separate',
                borderSpacing: '0 6px'
              }}>
                <thead>
                  <tr>
                    {tab === 'users' && (
                      <>
                        <th style={headerStyle} onClick={() => toggleSort('id')}>
                          <div style={headerInnerStyle}>
                            ID
                            <SortIcons sortKey={sortKey} sortDir={sortDir} currentKey="id" />
                          </div>
                        </th>
                        <th style={headerStyle} onClick={() => toggleSort('username')}>
                          <div style={headerInnerStyle}>
                            İstifadəçi
                            <SortIcons sortKey={sortKey} sortDir={sortDir} currentKey="username" />
                          </div>
                        </th>
                        <th style={headerStyle}>Email</th>
                        <th style={headerStyle}>Rol</th>
                        <th style={headerStyle}>Status</th>
                        <th style={headerStyle}>Tarix</th>
                        <th style={headerStyle}>Əməliyyat</th>
                      </>
                    )}

                    {tab === 'hotels' && (
                      <>
                        <th style={headerStyle} onClick={() => toggleSort('id')}>
                          <div style={headerInnerStyle}>
                            ID
                            <SortIcons sortKey={sortKey} sortDir={sortDir} currentKey="id" />
                          </div>
                        </th>
                        <th style={headerStyle} onClick={() => toggleSort('name')}>
                          <div style={headerInnerStyle}>
                            Ad
                            <SortIcons sortKey={sortKey} sortDir={sortDir} currentKey="name" />
                          </div>
                        </th>
                        <th style={headerStyle}>Şəhər</th>
                        <th style={headerStyle}>Ünvan</th>
                        <th style={headerStyle}>Əlaqə</th>
                        <th style={headerStyle}>Əməliyyat</th>
                      </>
                    )}

                    {tab === 'rooms' && (
                      <>
                        <th style={headerStyle} onClick={() => toggleSort('id')}>
                          <div style={headerInnerStyle}>
                            ID
                            <SortIcons sortKey={sortKey} sortDir={sortDir} currentKey="id" />
                          </div>
                        </th>
                        <th style={headerStyle}>Hotel</th>
                        <th style={headerStyle}>Otaq №</th>
                        <th style={headerStyle}>Tip</th>
                        <th style={headerStyle}>Tutum</th>
                        <th style={headerStyle}>Qiymət</th>
                        <th style={headerStyle}>Status</th>
                        <th style={headerStyle}>Əməliyyat</th>
                      </>
                    )}

                    {tab === 'reservations' && (
                      <>
                        <th style={headerStyle} onClick={() => toggleSort('id')}>
                          <div style={headerInnerStyle}>
                            ID
                            <SortIcons sortKey={sortKey} sortDir={sortDir} currentKey="id" />
                          </div>
                        </th>
                        <th style={headerStyle}>İstifadəçi</th>
                        <th style={headerStyle}>Otaq</th>
                        <th style={headerStyle}>Giriş</th>
                        <th style={headerStyle}>Çıxış</th>
                        <th style={headerStyle}>Məbləğ</th>
                        <th style={headerStyle}>Status</th>
                        <th style={headerStyle}>Əməliyyat</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr>
                      <td colSpan={8} style={{ padding: 32, textAlign: 'center', color: '#64748B' }}>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>Yüklənir...</div>
                      </td>
                    </tr>
                  ) : pageItems.length === 0 ? (
                    <tr>
                      <td colSpan={8} style={{ padding: 32, textAlign: 'center', color: '#64748B' }}>
                        <div style={{ fontSize: 14, fontWeight: 600 }}>Məlumat tapılmadı</div>
                      </td>
                    </tr>
                  ) : pageItems.map((it, idx) => (
                    <tr
                      key={it.id ?? idx}
                      style={{
                        background: '#0F172A',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#1E293B';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#0F172A';
                      }}
                    >
                      {tab === 'users' && (
                        <>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 700, color: '#667eea', fontSize: 13 }}>#{it.id}</span>
                          </td>
                          <td style={cellStyle}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <div style={{
                                width: 36,
                                height: 36,
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 13,
                                fontWeight: 700,
                                color: '#fff'
                              }}>
                                {(it.username || it.name || 'U')[0].toUpperCase()}
                              </div>
                              <span style={{ fontWeight: 600, fontSize: 13 }}>{it.username || it.name || '-'}</span>
                            </div>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#94A3B8', fontSize: 13 }}>{it.email || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{
                              padding: '4px 10px',
                              borderRadius: 8,
                              background: 'rgba(102, 126, 234, 0.15)',
                              color: '#667eea',
                              fontSize: 11,
                              fontWeight: 700
                            }}>
                              {(it.role || (it.roles && it.roles[0]?.name) || 'USER').replace('ROLE_', '')}
                            </span>
                          </td>
                          <td style={cellStyle}>
                            <StatusPill status={(it.enabled || it.active) ? 'active' : 'inactive'} />
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#64748B', fontSize: 12 }}>{formatDate(it.createdAt || it.created)}</span>
                          </td>
                          <td style={cellStyle}>
                            <ActionButtons 
                              onView={() => console.log('View user', it.id)} 
                              onEdit={() => console.log('Edit user', it.id)} 
                              onDelete={() => console.log('Delete user', it.id)} 
                            />
                          </td>
                        </>
                      )}

                      {tab === 'hotels' && (
                        <>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 700, color: '#667eea', fontSize: 13 }}>#{it.id}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 600, fontSize: 13 }}>{it.name || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#94A3B8', fontSize: 13 }}>{it.city || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#64748B', fontSize: 12 }}>{it.address || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#64748B', fontSize: 12 }}>{it.contactNumber || it.phone || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <ActionButtons 
                              onView={() => console.log('View hotel', it.id)} 
                              onEdit={() => console.log('Edit hotel', it.id)} 
                              onDelete={() => console.log('Delete hotel', it.id)} 
                            />
                          </td>
                        </>
                      )}

                      {tab === 'rooms' && (
                        <>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 700, color: '#667eea', fontSize: 13 }}>#{it.id}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#94A3B8', fontSize: 13 }}>
                              {(it.hotel && it.hotel.name) || `Hotel #${it.hotelId}` || '-'}
                            </span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 600, fontSize: 13 }}>{it.roomNumber || it.number || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#94A3B8', fontSize: 12 }}>{it.roomType || it.type || '-'}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#64748B', fontSize: 12 }}>{it.capacity || '-'} nəfər</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 700, color: '#10B981', fontSize: 13 }}>
                              ₼{it.pricePerNight || it.price || '-'}
                            </span>
                          </td>
                          <td style={cellStyle}>
                            <StatusPill status={it.isAvailable ? 'available' : 'occupied'} />
                          </td>
                          <td style={cellStyle}>
                            <ActionButtons 
                              onView={() => console.log('View room', it.id)} 
                              onEdit={() => console.log('Edit room', it.id)} 
                              onDelete={() => console.log('Delete room', it.id)} 
                            />
                          </td>
                        </>
                      )}

                      {tab === 'reservations' && (
                        <>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 700, color: '#667eea', fontSize: 13 }}>#{it.id}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#94A3B8', fontSize: 13 }}>
                              {(it.user && it.user.username) || `User #${it.userId}` || '-'}
                            </span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ color: '#94A3B8', fontSize: 13 }}>
                              {(it.room && `Room #${it.room.id}`) || `Room #${it.roomId}` || '-'}
                            </span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ fontSize: 12 }}>{formatDate(it.checkInDate)}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ fontSize: 12 }}>{formatDate(it.checkOutDate)}</span>
                          </td>
                          <td style={cellStyle}>
                            <span style={{ fontWeight: 700, color: '#10B981', fontSize: 13 }}>
                              ₼{it.totalPrice || it.amount || '-'}
                            </span>
                          </td>
                          <td style={cellStyle}>
                            <StatusPill status={it.status || 'pending'} />
                          </td>
                          <td style={cellStyle}>
                            <ActionButtons 
                              onView={() => console.log('View reservation', it.id)} 
                              onEdit={() => console.log('Edit reservation', it.id)} 
                              onDelete={() => console.log('Delete reservation', it.id)} 
                            />
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
              paddingTop: 20,
              borderTop: '1px solid rgba(51, 65, 85, 0.5)',
              flexWrap: 'wrap',
              gap: 12
            }}>
              <div style={{ color: '#64748B', fontSize: 13 }}>
                <strong style={{ color: '#E2E8F0' }}>{filtered.length}</strong> nəticə — 
                Səhifə <strong style={{ color: '#E2E8F0' }}>{page}</strong> / {pageCount}
              </div>
              
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { label: '◄◄', action: () => setPage(1), disabled: page === 1 },
                  { label: '◄', action: () => setPage(p => Math.max(1, p - 1)), disabled: page === 1 },
                  { label: '►', action: () => setPage(p => Math.min(pageCount, p + 1)), disabled: page === pageCount },
                  { label: '►►', action: () => setPage(pageCount), disabled: page === pageCount },
                ].map((btn, idx) => (
                  <button
                    key={idx}
                    onClick={btn.action}
                    disabled={btn.disabled}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      background: btn.disabled ? '#0F172A' : '#1E293B',
                      color: btn.disabled ? '#475569' : '#E2E8F0',
                      border: '1px solid rgba(51, 65, 85, 0.8)',
                      cursor: btn.disabled ? 'not-allowed' : 'pointer',
                      fontWeight: 600,
                      fontSize: 13,
                      transition: 'all 0.2s ease',
                      opacity: btn.disabled ? 0.5 : 1
                    }}
                    onMouseEnter={(e) => {
                      if (!btn.disabled) {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
                        e.currentTarget.style.borderColor = '#667eea';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!btn.disabled) {
                        e.currentTarget.style.background = '#1E293B';
                        e.currentTarget.style.borderColor = 'rgba(51, 65, 85, 0.8)';
                      }
                    }}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Settings Page */}
        {tab === 'settings' && (
          <div style={{
            background: '#1E293B',
            borderRadius: 16,
            padding: 48,
            border: '1px solid rgba(51, 65, 85, 0.5)',
            textAlign: 'center'
          }}>
            <Settings size={56} color="#667eea" style={{ marginBottom: 16 }} />
            <h2 style={{ margin: '0 0 8px 0', fontSize: 22, fontWeight: 700 }}>Tənzimləmələr</h2>
            <p style={{ color: '#64748B', fontSize: 14 }}>Bu bölmə hazırlanma mərhələsindədir</p>
          </div>
        )}

      {/* Analytics Page */}
       {tab === 'analytics' && (
  <PremiumAnalytics />
       )}

        {error && (
          <div style={{
            marginTop: 20,
            padding: 14,
            borderRadius: 10,
            background: 'rgba(239, 68, 68, 0.15)',
            color: '#FCA5A5',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            fontSize: 13,
            fontWeight: 600
          }}>
            ⚠️ {error}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        /* Scrollbar Styling */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #0F172A;
        }
        ::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
}

// Helper Components
function SortIcons({ sortKey, sortDir, currentKey }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 1, marginLeft: 4 }}>
      <ChevronUp size={11} style={{ opacity: sortKey === currentKey && sortDir === 'asc' ? 1 : 0.3 }} />
      <ChevronDown size={11} style={{ opacity: sortKey === currentKey && sortDir === 'desc' ? 1 : 0.3 }} />
    </div>
  );
}

function ActionButtons({ onView, onEdit, onDelete }) {
  const buttonStyle = {
    padding: '6px',
    borderRadius: 7,
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  return (
    <div style={{ display: 'flex', gap: 6 }}>
      <button
        onClick={onView}
        style={{
          ...buttonStyle,
          background: 'rgba(79, 172, 254, 0.15)',
          color: '#4facfe'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(79, 172, 254, 0.25)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(79, 172, 254, 0.15)'}
        title="Bax"
      >
        <Eye size={14} />
      </button>
      <button
        onClick={onEdit}
        style={{
          ...buttonStyle,
          background: 'rgba(251, 191, 36, 0.15)',
          color: '#FBBF24'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.25)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(251, 191, 36, 0.15)'}
        title="Redaktə et"
      >
        <Edit size={14} />
      </button>
      <button
        onClick={onDelete}
        style={{
          ...buttonStyle,
          background: 'rgba(239, 68, 68, 0.15)',
          color: '#EF4444'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.25)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)'}
        title="Sil"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

const headerStyle = {
  padding: '14px 12px',
  textAlign: 'left',
  color: '#64748B',
  fontSize: 11,
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.5px',
  cursor: 'pointer',
  userSelect: 'none',
  background: '#0F172A',
  borderBottom: '1px solid rgba(51, 65, 85, 0.5)'
};

const headerInnerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 4
};

const cellStyle = {
  padding: '14px 12px',
  fontSize: 13,
  borderBottom: '1px solid rgba(51, 65, 85, 0.3)'
};