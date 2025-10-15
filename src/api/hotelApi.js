// src/api/hotelApi.js
import api from "./axiosInstance"; // sənin axiosInstance faylın

const hotelApi = {
  getAll: async () => {
    try {
      const res = await api.get("/hotel/getAllHotels");
      return res.data;
    } catch (err) {
      console.error("Get all hotels error:", err);
      throw err;
    }
  },

  getById: async (id) => {
    try {
      const res = await api.get(`/hotel/getHotelByID/${id}`);
      return res.data;
    } catch (err) {
      console.error(`Get hotel by id ${id} error:`, err);
      throw err;
    }
  },

  create: async (dto) => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.post("/hotel/admin/createHotel", dto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error("Create hotel error:", err);
      throw err;
    }
  },

  update: async (id, dto) => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.put(`/hotel/admin/updateHotel/${id}`, dto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (err) {
      console.error(`Update hotel ${id} error:`, err);
      throw err;
    }
  },

  delete: async (id) => {
    try {
      const token = localStorage.getItem("token");
      await api.delete(`/hotel/admin/deleteHotelById/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error(`Delete hotel ${id} error:`, err);
      throw err;
    }
  },
};

export default hotelApi;
