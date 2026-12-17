export function toSplitSlug(text: string) {
	return decodeURIComponent(text)
		.trim()
		.replace(/^\d+-/, '')
		.split('-')
		.map((word) =>
			word ? word.charAt(0).toUpperCase() + word.slice(1) : '',
		)
		.join(' ');
}
