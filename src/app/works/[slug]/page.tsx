import { notFound } from "next/navigation";

import { getAllWorks, getWorkBySlug } from "@/lib/works";

export async function generateStaticParams() {
	const works = await getAllWorks();
	return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
	const work = await getWorkBySlug(params.slug);
	if (!work) return {};
	return {
		title: `${work.title} – Works`,
		description: work.summary ?? "制作物の詳細",
	};
}

export default async function WorkDetailPage({ params }: { params: { slug: string } }) {
	const work = await getWorkBySlug(params.slug);
	if (!work) return notFound();

	return (
		<article className="prose prose-neutral max-w-none">
			<h1>{work.title}</h1>
			<p className="!mt-2 text-sm text-neutral-600">
				<time dateTime={work.date}>{work.date}</time>
				{work.stack && work.stack.length > 0 && (
					<>
						<span> ・ </span>
						<span>{work.stack.join(", ")}</span>
					</>
				)}
			</p>
			{work.summary && <p className="!mt-6">{work.summary}</p>}
			<hr className="my-8" />
			<p className="text-sm text-neutral-500">ここに作品の本文や画像を後で追加します。</p>
		</article>
	);
}
