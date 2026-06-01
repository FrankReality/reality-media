import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminExists = await prisma.admin.findUnique({
    where: { email: "admin@realitymedia.com" },
  });

  if (!adminExists) {
    await prisma.admin.create({
      data: {
        email: "admin@realitymedia.com",
        password: "admin123", // In production, hash this with bcrypt
        name: "Admin",
        role: "admin",
      },
    });
    console.log("Admin user created");
  }

  // Seed testimonials
  const testimonialCount = await prisma.testimonial.count();
  if (testimonialCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          name: "Sarah Johnson",
          role: "CEO",
          company: "TechVision Ltd",
          content: "Reality Media transformed our brand completely. Their printing quality is exceptional.",
          rating: 5,
        },
        {
          name: "David Okonkwo",
          role: "Marketing Director",
          company: "AfriGrowth Inc",
          content: "The website they designed for us increased our online presence by 300%. Truly world-class.",
          rating: 5,
        },
        {
          name: "Fatima Ibrahim",
          role: "Event Planner",
          company: "Dream Events",
          content: "From event branding to photography, Reality Media delivered beyond our expectations.",
          rating: 5,
        },
        {
          name: "Michael Chen",
          role: "Founder",
          company: "ShopEasy NG",
          content: "Our e-commerce website built by Reality Media is fast, beautiful, and converts well.",
          rating: 5,
        },
      ],
    });
    console.log("Testimonials seeded");
  }

  // Seed site settings
  const settingsCount = await prisma.siteSettings.count();
  if (settingsCount === 0) {
    await prisma.siteSettings.createMany({
      data: [
        { key: "site_name", value: "Reality Media Digital Prints and Advertisement" },
        { key: "site_tagline", value: "Premium Creative Media Solutions" },
        { key: "site_description", value: "Premium modern creative media agency specializing in digital printing, advertising, photography, videography, branding, media production, web design, and digital business solutions." },
        { key: "contact_phone", value: "+234 000 000 0000" },
        { key: "contact_email", value: "info@realitymedia.com" },
        { key: "contact_address", value: "Reality Media Studio, Lagos, Nigeria" },
      ],
    });
    console.log("Site settings seeded");
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
