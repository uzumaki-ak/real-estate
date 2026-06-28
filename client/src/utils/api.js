import axios from "axios";
import dayjs from "dayjs";
import { toast } from "react-toastify";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getAllProperties = async () => {
  try {
    const response = await api.get("/residency/allresd", {
      timeout: 10 * 1000,
    });

    if (response.status === 400 || response.status === 500) {
      throw response.data;
    }
    return response.data;
  } catch (error) {
    toast.error("Something went wrong");
    throw error;
  }
};

export const getProperty = async (id) => {
  try {
    const response = await api.get(`/residency/${id}`, {
      timeout: 10 * 1000,
    });

    if (response.status === 400 || response.status === 500) {
      throw response.data;
    }
    return response.data;
  } catch (error) {
    toast.error("Something went wrong");
    throw error;
  }
};

export const createUser = async (email, name) => {
  try {
    await api.post(`/user/register`, { email, name });
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  }
};

export const bookVisit = async (date, propertyId, name, email, phone) => {
  try {
    await api.post(`/user/bookVisit/${propertyId}`, {
      name,
      email,
      phone,
      date: dayjs(date).format("DD/MM/YYYY"),
    });
  } catch (error) {
    throw error;
  }
};

export const removeBooking = async (id, email) => {
  try {
    await api.post(`/user/removeBooking/${id}`, { email });
  } catch (error) {
    toast.error("Something went wrong, Please try again");
    throw error;
  }
};

export const toFav = async (id, email) => {
  try {
    await api.post(`/user/toFav/${id}`, { email });
  } catch (e) {
    throw e;
  }
};

export const getAllFav = async (email) => {
  if (!email) return [];
  try {
    const res = await api.post(`/user/allFav`, { email });
    return res.data["favResidenciesID"];
  } catch (e) {
    toast.error("Something went wrong while fetching favs");
    throw e;
  }
};

export const getAllBookings = async (email) => {
  if (!email) return [];
  try {
    const res = await api.post(`/user/allBookings`, { email });
    return res.data["bookedVisits"];
  } catch (error) {
    toast.error("Something went wrong while fetching bookings");
    throw error;
  }
};

export const createResidency = async (data) => {
  try {
    const res = await api.post(`/residency/create`, { data });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateResidency = async (id, data) => {
  try {
    const res = await api.put(`/residency/${id}`, { data });
    return res.data;
  } catch (error) {
    throw error;
  }
};

// Admin API routes
export const getAllBookingsAdmin = async () => {
  try {
    const res = await api.get(`/admin/bookings`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteBookingAdmin = async (id) => {
  try {
    const res = await api.delete(`/admin/bookings/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getAllContactsAdmin = async () => {
  try {
    const res = await api.get(`/admin/contacts`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteContactAdmin = async (id) => {
  try {
    const res = await api.delete(`/admin/contacts/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteResidencyAdmin = async (id) => {
  try {
    const res = await api.delete(`/residency/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getAllBlogs = async () => {
  try {
    const res = await api.get(`/admin/blogs`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createBlog = async (data) => {
  try {
    const res = await api.post(`/admin/blogs`, data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteBlogAdmin = async (id) => {
  try {
    const res = await api.delete(`/admin/blogs/${id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateBlog = async (id, data) => {
  try {
    const res = await api.put(`/admin/blogs/${id}`, data);
    return res.data;
  } catch (error) {
    throw error;
  }
};