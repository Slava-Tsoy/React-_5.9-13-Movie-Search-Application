import { NextResponse } from 'next/server';
import { getGenres } from '@/modules/movies/api/getGenres';

export async function GET() {
	try {
		const data = await getGenres();

		return NextResponse.json(data);
	} catch {
		return NextResponse.json(
			{ error: 'Failed to create guest session' },
			{ status: 500 },
		);
	}
}
