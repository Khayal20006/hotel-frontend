import api from "./axiosConfig";

// // Tarixi "DD-MM-YYYY" formatından "YYYY-MM-DD" formatına çevirir
// const formatDateToYYYYMMDD = (date) => {
//   if (!date) return null;
//   const [day, month, year] = date.split("-");
//   return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
// };

function formatDateToYYYYMMDD(date) {
  if (!date) return null;

  const d = new Date(date);

  // If invalid date, log and return as-is
  if (isNaN(d.getTime())) {
    console.error("Invalid date format:", date);
    return date; // leave unchanged, maybe already in correct format
  }

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


const getAuthHeader = (token) => ({
  Authorization: `Bearer ${token}`,
  "Content-Type": "application/json",
});

const reservationApi = {
  getAll: async (token) => {
    try {
      const res = await api.get("/hotel/reservations/get-All-Reservations", {
        headers: getAuthHeader(token),
      });
      return res.data;
    } catch (err) {
      console.error("Error fetching all reservations:", err.response?.data || err.message);
      throw err;
    }
  },

  getByUser: async (userId, token) => {
    try {
      const res = await api.get(`/hotel/reservations/user/${userId}`, {
        headers: getAuthHeader(token),
      });
      return res.data;
    } catch (err) {
      console.error(`Error fetching reservations for user ${userId}:`, err.response?.data || err.message);
      throw err;
    }
  },

  getByStatus: async (status, token) => {
    try {
      const res = await api.get(`/hotel/reservations/status/${status}`, {
        headers: getAuthHeader(token),
      });
      return res.data;
    } catch (err) {
      console.error(`Error fetching reservations with status ${status}:`, err.response?.data || err.message);
      throw err;
    }
  },

  create: async (dto, token) => {
    try {
      if (dto.checkInDate) dto.checkInDate = formatDateToYYYYMMDD(dto.checkInDate);
      if (dto.checkOutDate) dto.checkOutDate = formatDateToYYYYMMDD(dto.checkOutDate);

      const res = await api.post("/hotel/reservations/create-reservation", dto, {
        headers: getAuthHeader(token),
      });
      return res.data;
    } catch (err) {
      console.error("Error creating reservation:", err.response?.data || err.message);
      throw err;
    }
  },

  updateStatus: async (id, status, date, token) => {
    try {
      const params = { status };
      if (date) params.date = formatDateToYYYYMMDD(date);

      const res = await api.put(`/hotel/reservations/${id}/status`, null, {
        headers: getAuthHeader(token),
        params,
      });
      return res.data;
    } catch (err) {
      console.error(`Error updating status for reservation ${id}:`, err.response?.data || err.message);
      throw err;
    }
  },

  cancel: async (id, token) => {
    try {
      const res = await api.put(`/hotel/reservations/${id}/cancel`, null, {
        headers: getAuthHeader(token),
      });
      return res.data;
    } catch (err) {
      console.error(`Error canceling reservation ${id}:`, err.response?.data || err.message);
      throw err;
    }
  },

  delete: async (id, token) => {
    try {
      const res = await api.delete(`/hotel/reservations/${id}`, {
        headers: getAuthHeader(token),
      });
      return res.data;
    } catch (err) {
      console.error(`Error deleting reservation ${id}:`, err.response?.data || err.message);
      throw err;
    }
  },
};

export default reservationApi;
