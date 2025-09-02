import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/posts";
import PostCard from "../components/PostCard";


export default function PostsPage() {
const navigate = useNavigate();
const { data, isLoading, isError, error, refetch } = useQuery({
queryKey: ["posts"],
queryFn: fetchPosts,
staleTime: 15 * 60 * 1000, // 15 min cache
});


if (isLoading) return <div>Loading...</div>;
if (isError) return <div className="text-red-500">Error: {error.message}</div>;


return (
<section>
<div className="mb-4 flex items-center justify-between">
<h2 className="text-2xl font-bold">Posts</h2>
<button
className="text-sm px-3 py-2 rounded-lg border bg-white hover:bg-gray-50"
onClick={() => refetch({ cancelRefetch: false })}
>
Refresh
</button>
</div>


<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
{data.map((post) => (
<div key={post.id} onClick={() => navigate(`/posts/${post.id}`)}>
<PostCard post={post} />
</div>
))}
</div>
</section>
);
}