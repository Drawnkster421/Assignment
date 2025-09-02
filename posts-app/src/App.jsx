import { Outlet, Link } from "react-router-dom";


export default function App() {
return (
<div className="min-h-screen bg-gray-50">
<header className="sticky top-0 bg-white border-b z-10">
<nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
<h1 className="text-xl font-bold">Posts App</h1>
<Link to="/posts" className="text-blue-600 hover:underline">Posts</Link>
</nav>
</header>
<main className="max-w-5xl mx-auto px-4 py-6">
<Outlet />
</main>
</div>
);
}