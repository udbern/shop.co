"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
	const pathname = usePathname();
	const segments = pathname.split("/").filter(Boolean);

	const crumbs = [
		{ label: "Home", href: "/" },
		...segments.map((seg, idx) => {
			const href = "/" + segments.slice(0, idx + 1).join("/");
			return { label: decodeURIComponent(seg.replace(/\[|\]/g, "")), href };
		}),
	];

	return (
		<nav aria-label="Breadcrumb" className="bg-white border-t border-gray-200">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 py-2">
				<ol className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
					{crumbs.map((c, i) => {
						const isLast = i === crumbs.length - 1;
						return (
							<li key={c.href} className="flex items-center gap-2">
								{isLast ? (
									<span className="font-medium text-gray-900">{c.label}</span>
								) : (
									<Link href={c.href} className="hover:text-gray-900">{c.label}</Link>
								)}
								{!isLast && <span className="text-gray-400">/</span>}
							</li>
						);
					})}
				</ol>
			</div>
		</nav>
	);
} 