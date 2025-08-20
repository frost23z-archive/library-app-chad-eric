import type { RouteObject } from "react-router"
import { createBrowserRouter } from "react-router"
import App from "./App"
import HomePage from "./layout/homepage/Homepage"
import { SearchBooksPage } from "./layout/searchbookpage/SearchBooksPage"

export const routes: RouteObject[] = [
	{
		path: "/",
		element: <App />,
		children: [
			{
				index: true,
				element: <HomePage />
			},
			{
				path: "search",
				element: <SearchBooksPage />
			}
		]
	}
]

const router = createBrowserRouter(routes)
export default router
