import Link from "next/link";

import type { Work } from "@/lib/works";

export function WorkCard({ work }: { work: Work }) {
	return (
		<article className="rounded-2xl border p-5 hover:shadow-sm transition">
			<h3 className="text-lg font-semibold">
				<Link href={`/works/${work.slug}`} className="hover:underline">
					{work.title}
				</Link>
			</h3>
			{work.summary && <p className="mt-2 text-sm text-neutral-600">{work.summary}</p>}
			<div className="mt-3 flex items-center gap-2 text-xs text-neutral-500">
				<time dateTime={work.date}>{work.date}</time>
				{work.stack && work.stack.length > 0 && <span aria-hidden>・</span>}
				<ul className="flex gap-1 flex-wrap">
					{work.stack?.map((s) => (
						<li key={s} className="px-2 py-0.5 rounded-full border text-[11px]">
							{s}
						</li>
					))}
				</ul>
			</div>
		</article>
	);
}
