'use client';

import { useSyncExternalStore } from 'react';
import { Alert } from 'antd';
import { MdWifiOff } from 'react-icons/md';

function subscribe(callback: () => void) {
	window.addEventListener('online', callback);
	window.addEventListener('offline', callback);
	return () => {
		window.removeEventListener('online', callback);
		window.removeEventListener('offline', callback);
	};
}

export default function OfflineBanner() {
	const isOnline = useSyncExternalStore(
		subscribe,
		() => navigator.onLine,
		() => true,
	);

	if (isOnline) return null;

	return (
		<Alert
			className="mb-4 w-full"
			type="warning"
			showIcon
			icon={<MdWifiOff size={22} />}
			title="No internet connection"
			description="Check your network connection. Data may be unavailable until the connection is restored."
		/>
	);
}
