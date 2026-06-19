import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function at(dayOffset: number, hour: number) {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, 0, 0, 0);
  return d;
}

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to seed in production");
  }

  const email = "demo@planer.app";
  const passwordHash = await bcrypt.hash("demo12345", 12);

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Demo", passwordHash },
  });

  await prisma.event.deleteMany({ where: { userId: user.id } });

  await prisma.event.createMany({
    data: [
      { userId: user.id, title: "Командна зустріч", description: "Щотижневий синк команди", startsAt: at(0, 10), importance: "IMPORTANT" },
      { userId: user.id, title: "Обід з клієнтом", startsAt: at(1, 13), importance: "NORMAL" },
      { userId: user.id, title: "Дедлайн релізу v1", description: "Фінальний реліз", startsAt: at(2, 18), importance: "CRITICAL" },
      { userId: user.id, title: "Рев'ю коду", startsAt: at(3, 15), importance: "IMPORTANT" },
      { userId: user.id, title: "Планування спринту", startsAt: at(5, 11), importance: "NORMAL" },
    ],
  });

  console.log(`Seeded ${email} / demo12345 with demo events`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
