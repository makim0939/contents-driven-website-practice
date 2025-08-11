import { WorkCard } from "@/components/WorkCard";
import { getAllWorks, getWorkBySlug } from "@/lib/works";

export async function generateMetadata({ params }: { params: { slug: string } }) {
	const work = await getWorkBySlug(params.slug);
	if (!work) return {};
	return {
		title: `${work.title} – Works`,
		description: work.summary ?? "制作物の詳細",
	};
}

export default async function WorksPage() {
	const works = await getAllWorks();
	return (
		<main className=" space-y-6 p-4">
			<header>
				<h1 className="text-3xl font-bold ">Works</h1>
				<p className="text-neutral-700 leading-7">
					`contents/works.json`の内容に応じて動的に成果物を表示します。
				</p>
			</header>
			<hr className="my-8" />
			<div
				className=" 
                    grid gap-4
                    [grid-template-columns:repeat(auto-fill,minmax(220px,1fr))]
                    sm:[grid-template-columns:repeat(auto-fill,minmax(240px,1fr))]
                    lg:[grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]
                "
			>
				{works.map((w) => (
					<WorkCard key={w.slug} work={w} />
				))}
			</div>
		</main>
	);
}
