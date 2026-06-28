import asyncHandler from "express-async-handler";

import { prisma } from "../config/prismaConfig.js";

export const createUser = asyncHandler(async (req, res) => {
  let { email, name } = req.body;
  const userExists = await prisma.user.findUnique({ where: { email: email } });
  if (!userExists) {
    const user = await prisma.user.create({ data: { email, name } });
    res.send({
      message: "User registered successfully",
      user: user,
    });
  } else res.status(201).send({ message: "User already registered" });
});

// function to book a visit to resd
export const bookVisit = asyncHandler(async (req, res) => {
  const { email, name, phone, date } = req.body;
  const { id } = req.params; // propertyId

  try {
    // Check if user has already booked this property on this date
    const alreadyBooked = await prisma.booking.findFirst({
      where: { email, propertyId: id, date },
    });

    if (alreadyBooked) {
      res.status(400).json({ message: "You have already booked this property for this date" });
    } else {
      await prisma.booking.create({
        data: {
          name: name || "Anonymous",
          email,
          phone,
          date,
          propertyId: id
        },
      });
      res.send("Your visit is booked successfully");
    }
  } catch (err) {
    throw new Error(err.message);
  }
});

// funtion to get all bookings of a user
export const getAllBookings = asyncHandler(async (req, res) => {
  const { email } = req.body;
  try {
    const bookings = await prisma.booking.findMany({
      where: { email },
      include: { residency: true }
    });
    res.status(200).send({ bookedVisits: bookings });
  } catch (err) {
    throw new Error(err.message);
  }
});

// function to cancel the booking
export const cancelBooking = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const { id } = req.params; // booking id or property id
  try {
    // Try to delete by property ID and email first
    const booking = await prisma.booking.findFirst({
      where: { propertyId: id, email }
    });

    if (!booking) {
      res.status(404).json({ message: "Booking not found" });
    } else {
      await prisma.booking.delete({
        where: { id: booking.id }
      });
      res.send("Booking cancelled successfully");
    }
  } catch (err) {
    throw new Error(err.message);
  }
});

// function to add a resd in favourite list of a user
export const toFav = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const { rid } = req.params;

  try {
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
        // create user on the fly if not exists
        user = await prisma.user.create({ data: { email } });
    }

    if (user.favResidenciesID.includes(rid)) {
      const updateUser = await prisma.user.update({
        where: { email },
        data: {
          favResidenciesID: {
            set: user.favResidenciesID.filter((id) => id !== rid),
          },
        },
      });

      res.send({ message: "Removed from favorites", user: updateUser });
    } else {
      const updateUser = await prisma.user.update({
        where: { email },
        data: {
          favResidenciesID: {
            push: rid,
          },
        },
      });
      res.send({ message: "Updated favorites", user: updateUser });
    }
  } catch (err) {
    throw new Error(err.message);
  }
});

// function to get all favorites
export const getAllFavorites = asyncHandler(async (req, res) => {
  const { email } = req.body;
  try {
    const favResd = await prisma.user.findUnique({
      where: { email },
      select: { favResidenciesID: true },
    });
    res.status(200).send(favResd || { favResidenciesID: [] });
  } catch (err) {
    throw new Error(err.message);
  }
});

// function to submit a contact message
export const submitContact = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const contactMessage = await prisma.contactMessage.create({
      data: { name, email, message }
    });
    res.status(200).send({ message: "Message sent successfully", contactMessage });
  } catch (err) {
    throw new Error(err.message);
  }
});
