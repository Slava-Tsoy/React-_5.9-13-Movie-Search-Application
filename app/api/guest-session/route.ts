import { NextResponse } from 'next/server';
import { createGuestSession } from '@/modules/movies/api/createGuestSession';

export async function GET() {
	try {
		const data = await createGuestSession();

		return NextResponse.json(data);
	} catch {
		return NextResponse.json(
			{ error: 'Failed to create guest session' },
			{ status: 500 },
		);
	}
}
