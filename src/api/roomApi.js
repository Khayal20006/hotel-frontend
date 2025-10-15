// src/api/roomApi.js
import api from "./axiosInstance";

const roomApi = {
  getAll: async () => {
    try {
      const res = await api.get("/rooms");
      return res.data;
    } catch (err) {
      console.error("Get all rooms error:", err);
      throw err;
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/rooms/${id}`);
      return res.data;
    } catch (err) {
      console.error(`Get room by id ${id} error:`, err);
      throw err;
    }
  },

  create: async (roomDto) => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.post("/rooms", roomDto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error("Create room error:", err);
      throw err;
    }
  },

  update: async (id, roomDto) => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.put(`/rooms/${id}`, roomDto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error(`Update room ${id} error:`, err);
      throw err;
    }
  },

  delete: async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/rooms/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error(`Delete room ${id} error:`, err);
      throw err;
    }
  },

  searchByPrice: async (minPrice, maxPrice) => {
    try {
      const res = await api.get(`/rooms/search/price?minPrice=${minPrice}&maxPrice=${maxPrice}`);
      return res.data;
    } catch (err) {
      console.error("Search rooms by price error:", err);
      throw err;
    }
  },

  searchByCapacity: async (minCapacity, maxCapacity) => {
    try {
      const res = await api.get(`/rooms/search/capacity?minCapacity=${minCapacity}&maxCapacity=${maxCapacity}`);
      return res.data;
    } catch (err) {
      console.error("Search rooms by capacity error:", err);
      throw err;
    }
  },

  searchByDate: async (checkInDate, checkOutDate) => {
    try {
      const res = await api.get(`/rooms/search/availability?checkInDate=${checkInDate}&checkOutDate=${checkOutDate}`);
      return res.data;
    } catch (err) {
      console.error("Search rooms by date error:", err);
      throw err;
    }
  },
};

export default roomApi;
