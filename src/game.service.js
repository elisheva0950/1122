const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * Joins a user to a game.
 * @param {number} userId
 * @param {number} gameId
 * @returns {Promise<GameParticipant>}
 * @throws {Error} if the game doesn't exist, isn't Waiting, or user already joined
 */
async function joinGame(userId, gameId) {
  // 1. Verify the game exists
  const game = await prisma.game.findUnique({
    where: { id: gameId },
  });

  if (!game) {
    throw new Error(`Game with id ${gameId} not found.`);
  }

  // 2. Verify game status is Waiting
  if (game.status === 'Live') {
    throw new Error(`Cannot join game ${gameId}: game is already Live.`);
  }

  if (game.status === 'Finished') {
    throw new Error(`Cannot join game ${gameId}: game has already Finished.`);
  }

  // 3. Verify user is not already registered to this game
  const existing = await prisma.gameParticipant.findUnique({
    where: {
      userId_gameId: { userId, gameId },
    },
  });

  if (existing) {
    throw new Error(`User ${userId} is already registered to game ${gameId}.`);
  }

  // 4. Register the user as a Player
  const participant = await prisma.gameParticipant.create({
    data: {
      userId,
      gameId,
      role: 'Player',
    },
  });

  return participant;
}

module.exports = { joinGame, prisma };
