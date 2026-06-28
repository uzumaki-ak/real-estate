import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

const sourceDir = "C:\\Users\\asnoi\\Pictures\\Screenshots";
const propDir = "C:\\Users\\asnoi\\Downloads\\Full-stack-real-estate-youtube\\client\\public\\properties";

async function main() {
  console.log("Copying more images...");
  const files = fs.readdirSync(sourceDir).filter(f => f.endsWith('.png'));
  
  if (files.length < 65) {
    console.error("Not enough images in Screenshots folder.");
    return;
  }

  // Copy 60 properties images
  for (let i = 0; i < 60; i++) {
    fs.copyFileSync(path.join(sourceDir, files[i]), path.join(propDir, `prop_multi_${i+1}.png`));
  }

  console.log("Images copied! Wiping old residencies and seeding new ones...");
  
  await prisma.booking.deleteMany({});
  await prisma.residency.deleteMany({});

  let admin = await prisma.user.findUnique({ where: { email: 'adminestate07@gmail.com' } });

  const cities = ["New York", "Los Angeles", "Chicago", "Miami", "Austin", "Seattle", "Denver", "Boston", "San Francisco", "Las Vegas"];
  const countries = ["USA", "USA", "USA", "USA", "USA", "USA", "USA", "USA", "USA", "USA"];
  
  let imgIndex = 0;
  for (let i = 0; i < 10; i++) {
    const address = `${100 + i} Main St, ${cities[i]}`;
    const propertyImages = [];
    for (let j=0; j<6; j++) {
      propertyImages.push(`/properties/prop_multi_${imgIndex+1}.png`);
      imgIndex++;
    }

    const prop = await prisma.residency.create({
      data: {
        title: `Luxurious ${cities[i]} Estate`,
        description: `Experience the pinnacle of luxury living in this stunning property located in the heart of ${cities[i]}. Featuring breathtaking views, modern architecture, and state-of-the-art amenities. Perfect for families or professionals looking for an upgrade.`,
        price: 500000 + (i * 150000),
        address: address,
        city: cities[i],
        country: countries[i],
        facilities: { bedrooms: 3 + (i%3), bathrooms: 2 + (i%2), parkings: 1 + (i%2) },
        images: propertyImages,
        owner: { connect: { email: admin.email } },
      }
    });
    
    // Create 1 booking for each property
    await prisma.booking.create({
      data: {
        name: "Test User",
        email: "test@example.com",
        phone: "555-0101",
        date: `2026-07-0${(i%9)+1}`,
        propertyId: prop.id,
      }
    });
  }

  console.log("Database successfully seeded with multiple images!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
