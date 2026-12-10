import { Spin } from 'antd';

export default function Loading() {
	return (
		<div className="fixed inset-0 z-1000 flex flex-col items-center justify-center gap-4 bg-white/75 backdrop-blur-xs cursor-default select-none">
			<Spin size="large" />
			<div className="text-4xl">Loading...</div>
		</div>
	);
}
