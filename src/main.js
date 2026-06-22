const { PrismaClient } = require('@prisma/client');
const { joinGame } = require('./game.service');

const prisma = new PrismaClient();

async function main() {
  // 1. Connect to the database
  await prisma.$connect();
  console.log('Connected to database.');

  // 2. Create seed data: one User and one Game with status Waiting
  const user = await prisma.user.create({
    data: {
      name: 'Alice',
      email: `alice_${Date.now()}@example.com`, // unique email per run
    },
  });
  console.log(`Created user: ${user.name} (id: ${user.id})`);

  const game = await prisma.game.create({
    data: {
      title: 'Test Game',
      status: 'Waiting',
    },
  });
  console.log(`Created game: "${game.title}" (id: ${game.id}, status: ${game.status})`);

  // 3. Call joinGame with the created data
  try {
    const participant = await joinGame(user.id, game.id);
    console.log(`Success: User joined game (participantId: ${participant.id}, role: ${participant.role})`);
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}

main()
  .catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
