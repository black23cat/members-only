const { Client } = require('pg');
require('dotenv').config();

const SQL = `
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS users;

CREATE TABLE IF NOT EXISTS users(
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
  firstname varchar ( 50 )
  ,
  lastname varchar (50),
  email varchar ( 255 ),
  username varchar (30),
  password TEXT,
  isMember boolean,
  isAdmin boolean 
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  message_title varchar (50),
  message TEXT,
  date_added TIMESTAMPTZ DEFAULT NOW(),
  user_id TEXT
);
`;

async function main() {
  console.log('...seeding');
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();

  console.log('done');
}

main();
