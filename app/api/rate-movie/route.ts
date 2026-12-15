import { NextResponse } from 'next/server';
import { getMovieRate } from '@/modules/movies/api/getMovieRate';

export async function POST(request: Request) {
	try {
		const { movieId, rating, guestSessionId } = await request.json();

		if (!movieId || !guestSessionId || typeof rating !== 'number') {
			return NextResponse.json(
				{ error: 'Missing required fields' },
				{ status: 400 },
			);
		}

		const data = await getMovieRate(movieId, rating, guestSessionId);

		return NextResponse.json(data);
	} catch {
		return NextResponse.json(
			{ error: 'Failed to submit movie rating' },
			{ status: 500 },
		);
	}
}
