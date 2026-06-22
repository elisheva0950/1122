# Game Backend – Assessment Project

Node.js + Prisma + PostgreSQL, fully containerized.

## Run (single command)

```bash
docker-compose up --build
```

### What happens automatically:
1. PostgreSQL starts and becomes healthy
2. Prisma migrations run against the DB
3. `main.js` runs: creates a User + Game, then calls `joinGame`
4. You'll see in the logs:

```
Success: User joined game (participantId: 1, role: Player)
```

## Project Structure

```
game-backend/
├── prisma/
│   ├── schema.prisma          # Data models: User, Game, GameParticipant
│   └── migrations/            # Auto-generated SQL migrations
├── src/
│   ├── game.service.js        # Business logic – joinGame()
│   └── main.js                # Entry point – seed data & run flow
├── Dockerfile
├── docker-compose.yml
├── entrypoint.sh              # Wait for DB → migrate → run
└── package.json
```

## Data Model

- **User** — system user
- **Game** — a game entity with `GameStatus` enum: `Waiting | Live | Finished`
- **GameParticipant** — join table with `ParticipantRole` enum: `Player | Spectator`, plus a score field

## joinGame Logic

- Throws if the game doesn't exist
- Throws if game status is `Live` or `Finished`
- Throws if the user is already registered to the game
- Creates a `GameParticipant` record with role `Player`
