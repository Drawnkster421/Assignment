import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import PostsPage from "./pages/PostsPage";
import PostDetail from "./pages/PostDetail";


export const router = createBrowserRouter([
{
path: "/",
element: <App />,
children: [
{ path: "/", element: <PostsPage /> },
{ path: "/posts", element: <PostsPage /> },
{ path: "/posts/:id", element: <PostDetail /> },
],
},
]);