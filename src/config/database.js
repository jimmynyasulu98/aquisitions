import 'dotenv/config';

import {neon } from '@neondatabase/serverless';

import {drizzle} from 'drizzle-orm/neon-http';

const sql  = neon({
  url: process.env.DATABASE_URL,
});

const db = drizzle(sql);

export default {sql ,db};