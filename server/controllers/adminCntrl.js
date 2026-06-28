import asyncHandler from "express-async-handler";
import { prisma } from "../config/prismaConfig.js";

export const getAllBookings = asyncHandler(async (req, res) => {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
      include: { residency: true }
    });
    res.send(bookings);
  } catch (err) {
    throw new Error(err.message);
  }
});

export const getAllContacts = asyncHandler(async (req, res) => {
  try {
    const contacts = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.send(contacts);
  } catch (err) {
    throw new Error(err.message);
  }
});

export const deleteContact = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.contactMessage.delete({ where: { id } });
    res.send({ message: "Contact deleted successfully" });
  } catch (err) {
    throw new Error(err.message);
  }
});

export const deleteBooking = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.booking.delete({ where: { id } });
    res.send({ message: "Booking deleted successfully" });
  } catch (err) {
    throw new Error(err.message);
  }
});

export const getAllBlogs = asyncHandler(async (req, res) => {
  try {
    const blogs = await prisma.blog.findMany({ orderBy: { createdAt: "desc" } });
    res.send(blogs);
  } catch (err) {
    throw new Error(err.message);
  }
});

export const createBlog = asyncHandler(async (req, res) => {
  const { title, content, image, author } = req.body;
  try {
    const blog = await prisma.blog.create({
      data: { title, content, image, author }
    });
    res.send({ message: "Blog created successfully", blog });
  } catch (err) {
    throw new Error(err.message);
  }
});

export const updateBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { title, content, image, author } = req.body;
  try {
    const blog = await prisma.blog.update({
      where: { id },
      data: { title, content, image, author }
    });
    res.send({ message: "Blog updated successfully", blog });
  } catch (err) {
    throw new Error(err.message);
  }
});

export const deleteBlog = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.blog.delete({ where: { id } });
    res.send({ message: "Blog deleted successfully" });
  } catch (err) {
    throw new Error(err.message);
  }
});
