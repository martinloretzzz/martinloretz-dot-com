import { FC } from "react";

export interface PostMetadata {
	slug: string;
	date: string;
	author: string;
	title: string;
	description: string;
	external?: boolean;
}

export const BlogPostPreview: FC<PostMetadata> = ({ slug, date, author, title, description, external = false}) => {
	return (
		<a className="pl-1 group" href={external ? slug : `/blog/${slug}/`} target={external ? "_blank" : undefined}>
			<h3 className="text-lg head font-bold pb-2 group-hover:text-cyan-500">{title}</h3>
			<p className="text-sm text-gray-400 group-hover:text-gray-500">
				{date} - {description}
			</p>
		</a>
	);
};
