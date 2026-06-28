import asyncHandler from "express-async-handler";

import { prisma } from "../config/prismaConfig.js";

export const createResidency = asyncHandler(async (req, res) => {
  const {
    title,
    description,
    price,
    address,
    country,
    city,
    facilities,
    images,
  } = req.body.data;

  try {
    let owner = await prisma.user.findUnique({ where: { email: 'admin@admin.com' } });
    if (!owner) {
      owner = await prisma.user.create({ data: { email: 'admin@admin.com', name: 'Admin' } });
    }

    const residency = await prisma.residency.create({
      data: {
        title,
        description,
        price,
        address,
        country,
        city,
        facilities,
        images: images || [],
        owner: { connect: { email: 'admin@admin.com' } },
      },
    });

    res.send({ message: "Residency created successfully", residency });
  } catch (err) {
    if (err.code === "P2002") {
      throw new Error("A residency with this address is already there");
    }
    throw new Error(err.message);
  }
});

export const deleteResidency = asyncHandler(async (req, res) => {
  const { id } = req.params;
  try {
    // Delete associated bookings first
    await prisma.booking.deleteMany({
      where: { propertyId: id }
    });
    
    await prisma.residency.delete({
      where: { id }
    });
    res.send({ message: "Residency deleted successfully" });
  } catch (err) {
    throw new Error(err.message);
  }
});

export const updateResidency = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const {
    title,
    description,
    price,
    address,
    country,
    city,
    facilities,
    images,
  } = req.body.data;

  try {
    const residency = await prisma.residency.update({
      where: { id },
      data: {
        title,
        description,
        price,
        address,
        country,
        city,
        facilities,
        images: images || [],
      },
    });
    res.send({ message: "Residency updated successfully", residency });
  } catch (err) {
    throw new Error(err.message);
  }
});

// function to get all the documents/residencies
export const getAllResidencies = asyncHandler(async (req, res) => {
  const residencies = await prisma.residency.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  res.send(residencies);
});

// function to get a specific document/residency
export const getResidency = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const residency = await prisma.residency.findUnique({
      where: { id },
    });
    res.send(residency);
  } catch (err) {
    throw new Error(err.message);
  }
});
