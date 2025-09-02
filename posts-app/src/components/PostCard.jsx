export default function PostCard({ post }) {
return (
<article className="rounded-2xl bg-white p-5 shadow-sm hover:shadow-md transition cursor-pointer border">
<h3 className="text-lg font-semibold mb-2">{post.title}</h3>
<p className="text-gray-700 line-clamp-3">{post.body}</p>
<div className="mt-3 flex flex-wrap gap-2">
{post.tags?.map((tag) => (
<span key={tag} className="text-xs bg-gray-100 border px-2 py-1 rounded-full">
#{tag}
</span>
))}
</div>
</article>
);
}