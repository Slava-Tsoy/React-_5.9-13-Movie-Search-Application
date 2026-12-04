interface TruncateOptions {
	maxLength: number;
	suffix?: string;
}

export function truncateText(
	text: string | null | undefined,
	{ maxLength, suffix = '...' }: TruncateOptions,
) {
	if (!text) {
		return '';
	}

	if (text.length <= maxLength) {
		return text;
	}

	if (maxLength <= suffix.length) {
		return suffix.slice(0, maxLength);
	}

	const allowedLength = maxLength - suffix.length;

	let truncated = text.slice(0, allowedLength);

	if (text[allowedLength] !== ' ') {
		const lastSpaceIndex = truncated.lastIndexOf(' ');

		if (lastSpaceIndex > 0) {
			truncated = truncated.slice(0, lastSpaceIndex);
		}
	}

	truncated = truncated.replace(/[\s.,!?:;-]+$/, '');

	return `${truncated}${suffix}`;
}
