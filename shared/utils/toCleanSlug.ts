export function toCleanSlug(text: string) {
	return text
		.toLowerCase()
		.replace(/[^a-zа-яё0-9\s-]/g, '')
		.trim()
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');
}
