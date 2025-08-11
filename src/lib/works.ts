import worksData from "@/content/works.json";

export type Work = {
	slug: string;
	title: string;
	summary?: string;
	date: string; // YYYY-MM-DD
	stack?: string[];
};

export async function getAllWorks(): Promise<Work[]> {
	return (worksData as Work[]).sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getWorkBySlug(slug: string): Promise<Work | undefined> {
	const all = await getAllWorks();
	return all.find((w) => w.slug === slug);
}
