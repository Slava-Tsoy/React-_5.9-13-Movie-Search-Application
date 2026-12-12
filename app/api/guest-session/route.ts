import { NextResponse } from 'next/server';
import { API_KEY, BASE_URL } from '@/modules/movies/api/config';

export async function GET() {
	try {
		const url = `${BASE_URL}/authentication/guest_session/new?api_key=${API_KEY}`;
		const options = {
			method: 'GET',
			cache: 'no-store' as const,
			headers: {
				accept: 'application/json',
			},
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
			{ error: 'Failed to create guest session' },
			{ status: 500 },
		);
	}
}
