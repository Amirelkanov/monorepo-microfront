import { App } from "@/components/App";
import { LazyShop } from "@/pages/shop/Shop.lazy";
import { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { UserCard } from "@packages/shared/src/components/UserCard";

const routes = [
    {
        path: "/shop",
        element: <App />,
        children: [
            {
                path: "/shop/main",
                element: (
                    <Suspense fallback={<div> Loading...</div>}>
                        <LazyShop />
                    </Suspense>
                ),
            },
            {
                path: "/shop/second",
                element: (
                    <Suspense fallback={<div> Loading...</div>}>
                        <h2>Second page</h2>
                        <UserCard username="Amir" />
                    </Suspense>
                ),
            },
        ],
    },
];

export const router = createBrowserRouter(routes);

export default routes;
