import { App } from "@/components/App";
import { LazyAbout } from "@/pages/about/About.lazy";
import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";

const routes = [
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/admin/about",
                element: (
                    <Suspense fallback={<div>Loading...</div>}>
                        <LazyAbout />
                    </Suspense>
                ),
            },
        ],
    },
];

export const router = createBrowserRouter(routes);

export default routes;
