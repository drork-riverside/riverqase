import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { Sequelize } from 'sequelize';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const databasePath = path.resolve(__dirname, 'database/database.sqlite');

const dbDir = path.dirname(databasePath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: databasePath,
  logging: false,
});

const migrationsDir = path.join(__dirname, 'migrations');
const files = fs.readdirSync(migrationsDir).sort();

for (const file of files) {
  const mod = await import(path.join(migrationsDir, file));
  const qi = sequelize.getQueryInterface();
  try {
    await mod.up(qi, Sequelize);
    console.log(`  migrated: ${file}`);
  } catch (e) {
    if (e.message?.includes('already exists')) {
      console.log(`  skipped (exists): ${file}`);
    } else {
      throw e;
    }
  }
}

console.log('Migrations complete.');

const seedArg = process.argv.includes('--seed');
if (seedArg) {
  const seedersDir = path.join(__dirname, 'seeders');
  const seedFiles = fs.readdirSync(seedersDir).sort();
  for (const file of seedFiles) {
    const mod = await import(path.join(seedersDir, file));
    await mod.up(sequelize.getQueryInterface());
    console.log(`  seeded: ${file}`);
  }
  console.log('Seeding complete.');
}

await sequelize.close();
