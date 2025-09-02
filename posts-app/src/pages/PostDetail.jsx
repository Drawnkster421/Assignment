import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchPostById } from "../api/posts";


export default function PostDetail() {
const { id } = useParams();


const { data, isLoading, isError, error } = useQuery({
queryKey: ["post", id],
queryFn: () => fetchPostById(id),
staleTime: 15 * 60 * 1000,
});


if (isLoading) return <div>Loading...</div>;
if (isError) return <div className="text-red-500">Error: {error.message}</div>;


return (
<section>
<Link to="/posts" className="text-blue-600 hover:underline">← Back</Link>
<div className="mt-4 bg-white rounded-2xl p-6 shadow-sm border">
<h1 className="text-2xl font-bold mb-2">{data.title}</h1>
<p className="text-gray-800 mb-4">{data.body}</p>
<div className="flex flex-wrap gap-2 mb-4">
{data.tags?.map((tag) => (
<span key={tag} className="text-xs bg-gray-100 border px-2 py-1 rounded-full">
#{tag}
</span>
))}
</div>
<div className="text-sm text-gray-500">Post ID: {data.id}</div>
</div>
</section>
);
}