// app/api/reset-messages/route.js
import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function DELETE() {
  try {
    await pool.query('DELETE FROM messages');
await pool.query('ALTER SEQUENCE messages_id_seq RESTART WITH 1');
    return NextResponse.json({ message: 'Messages cleared and ID reset to 1' });
  } catch (error) {
    console.error('Error resetting messages:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
