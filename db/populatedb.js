const { Client } = require('pg');
require('dotenv').config();

const SQL = `
DROP TABLE IF EXISTS users;
CREATE TABLE users(
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
  firstname varchar ( 50 )
  ,
  lastname varchar (50),
  email varchar ( 255 ),
  username varchar (30),
  password TEXT,
  isMember boolean,
  isAdmin boolean );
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
