import { NextResponse } from 'next/server';
import { API_KEY, BASE_URL } from '@/modules/movies/api/config';

export async function POST(request: Request) {
	try {
		const { movieId, rating, guestSessionId } = await request.json();

		if (!movieId || !guestSessionId || typeof rating !== 'number') {
			return NextResponse.json(
				{ error: 'Missing required fields' },
				{ status: 400 },
			);
		}

		const url = `${BASE_URL}/movie/${movieId}/rating?api_key=${API_KEY}&guest_session_id=${guestSessionId}`;

		if (rating === 0) {
			const deleteOptions = {
				method: 'DELETE',
				headers: {
					accept: 'application/json',
					'Content-Type': 'application/json;charset=utf-8',
				},
			};
			const deleteRes = await fetch(url, deleteOptions);

			if (!deleteRes.ok) {
				return NextResponse.json(
					{ error: `TMDB error: ${deleteRes.status}` },
					{ status: deleteRes.status },
				);
			}

			return NextResponse.json({ success: true });
		}

		const options = {
			method: 'POST',
			headers: {
				accept: 'application/json',
				'Content-Type': 'application/json;charset=utf-8',
			},
			body: JSON.stringify({ value: rating }),
		};
		const res = await fetch(url, options);

		if (!res.ok) {
			return NextResponse.json(
				{ error: `TMDB error: ${res.status}` },
				{ status: res.status },
			);
		}

		const data = await res.json();

		return NextResponse.json(data);
	} catch {
		return NextResponse.json(
			{ error: 'Failed to submit movie rating' },
			{ status: 500 },
		);
	}
}
