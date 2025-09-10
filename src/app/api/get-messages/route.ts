import { NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET all messages
export async function GET() {
  try {
    const result = await pool.query(
      'SELECT * FROM messages ORDER BY created_at ASC'
    );
    return NextResponse.json({ messages: result.rows });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

// DELETE all messages and reset IDs
export async function DELETE() {
  try {
    await pool.query('TRUNCATE TABLE messages RESTART IDENTITY');
    return NextResponse.json({ message: 'All messages deleted and IDs reset' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}
