import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

const sourceDir = "C:\\Users\\asnoi\\Pictures\\Screenshots";
const propDir = "C:\\Users\\asnoi\\Downloads\\Full-stack-real-estate-youtube\\client\\public\\properties";
const blogDir = "C:\\Users\\asnoi\\Downloads\\Full-stack-real-estate-youtube\\client\\public\\blog";

// Create directories if they don't exist
if (!fs.existsSync(propDir)) fs.mkdirSync(propDir, { recursive: true });
if (!fs.existsSync(blogDir)) fs.mkdirSync(blogDir, { recursive: true });

async function main() {
  console.log("Copying images...");
  
  // Get all PNGs from Screenshots
  const files = fs.readdirSync(sourceDir).filter(f => f.endsWith('.png'));
  
  if (files.length < 15) {
    console.error("Not enough images in Screenshots folder to seed 15 items.");
    return;
  }

  // Copy properties images
  for (let i = 0; i < 10; i++) {
    fs.copyFileSync(path.join(sourceDir, files[i]), path.join(propDir, `prop${i+1}.png`));
  }

  // Copy blog images
  for (let i = 10; i < 15; i++) {
    fs.copyFileSync(path.join(sourceDir, files[i]), path.join(blogDir, `blog${i-9}.png`));
  }

  console.log("Images copied! Seeding database...");

  // Ensure Admin User exists for properties
  let admin = await prisma.user.findUnique({ where: { email: 'adminestate07@gmail.com' } });
  if (!admin) {
    admin = await prisma.user.create({ data: { email: 'adminestate07@gmail.com', name: 'Admin' } });
  }

  // Seed 10 Properties
  const cities = ["New York", "Los Angeles", "Chicago", "Miami", "Austin", "Seattle", "Denver", "Boston", "San Francisco", "Las Vegas"];
  const countries = ["USA", "USA", "USA", "USA", "USA", "USA", "USA", "USA", "USA", "USA"];
  
  for (let i = 0; i < 10; i++) {
    const address = `${100 + i} Main St, ${cities[i]}`;
    const exists = await prisma.residency.findFirst({ where: { address } });
    if (!exists) {
      await prisma.residency.create({
        data: {
          title: `Luxurious ${cities[i]} Estate`,
          description: `Experience the pinnacle of luxury living in this stunning property located in the heart of ${cities[i]}. Featuring breathtaking views, modern architecture, and state-of-the-art amenities. Perfect for families or professionals looking for an upgrade.`,
          price: 500000 + (i * 150000),
          address: address,
          city: cities[i],
          country: countries[i],
          facilities: { bedrooms: 3 + (i%3), bathrooms: 2 + (i%2), parkings: 1 + (i%2) },
          images: [`/properties/prop${i+1}.png`],
          owner: { connect: { email: admin.email } },
        }
      });
    }
  }

  // Seed 5 Blogs
  for (let i = 0; i < 5; i++) {
    await prisma.blog.create({
      data: {
        title: `Top Real Estate Trends in 202${4+i}`,
        content: `The real estate market is constantly evolving. In this article, we explore the top trends that are shaping the industry. From sustainable building materials to AI-driven property valuations, staying ahead of the curve is essential for both buyers and sellers. We dive deep into market analysis to provide you with actionable insights. Whether you are looking for your first home or your next big investment, these trends will guide your decisions.`,
        image: `/blog/blog${i+1}.png`,
        author: "Zain (Admin)"
      }
    });
  }

  // Seed 5 Contacts
  const names = ["Alice Smith", "Bob Jones", "Charlie Brown", "Diana Prince", "Evan Wright"];
  for (let i = 0; i < 5; i++) {
    await prisma.contactMessage.create({
      data: {
        name: names[i],
        email: `${names[i].split(" ")[0].toLowerCase()}@example.com`,
        message: `Hello! I am very interested in learning more about the properties you have available. Please get back to me as soon as possible. Thank you!`,
      }
    });
  }

  // Seed 5 Bookings
  // We need at least one property to book
  const prop = await prisma.residency.findFirst();
  if (prop) {
    for (let i = 0; i < 5; i++) {
      await prisma.booking.create({
        data: {
          name: names[i],
          email: `${names[i].split(" ")[0].toLowerCase()}@example.com`,
          phone: `555-010${i}`,
          date: `2026-07-0${i+1}`,
          propertyId: prop.id,
        }
      });
    }
  }

  console.log("Database successfully seeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
