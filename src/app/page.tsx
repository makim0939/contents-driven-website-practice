import Image from "next/image";
import Link from "next/link";

export default function Home() {
	return (
		<main className="space-y-6 p-4">
			<h1 className="text-3xl font-bold ">
				コンテンツ駆動型のWebサイトを構築する
			</h1>
			<p className="text-neutral-700 leading-7">
				BlogやWorksを動的に配信する最小構成のWebサイト
			</p>
			<div className="border border-neutral-300"></div>
			<ol className="underline space-y-4">
				<li className="">
					<Link href="/works">Worksを見る→</Link>
				</li>
				<li>
					<Link href="/blog">Blogを見る→</Link>
				</li>
			</ol>
		</main>
	);
}
