import type { RouteObject } from "react-router"
import { createBrowserRouter } from "react-router"
import App from "./App"
import { BookCheckoutPage } from "./layouts/bookcheckoutpage/BookCheckoutPage"
import HomePage from "./layouts/homepage/Homepage"
import ManageLibraryPage from "./layouts/ManageLibraryPage/ManageLibraryPage"
import { MessagesPage } from "./layouts/messagespage/MessagesPage"
import { SearchBooksPage } from "./layouts/searchbookpage/SearchBooksPage"
import { ShelfPage } from "./layouts/shelfpage/ShelfPage"
import LoginPage from "./pages/auth/LoginPage"
import RegisterPage from "./pages/auth/RegisterPage"
import ReviewsPage from "./pages/reviews/ReviewsPage"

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
			},
			{
				path: "checkout/:bookId",
				element: <BookCheckoutPage />
			},
			{
				path: "shelf",
				element: <ShelfPage />
			},
			{
				path: "messages",
				element: <MessagesPage />
			},
			{
				path: "login",
				element: <LoginPage />
			},
			{
				path: "register",
				element: <RegisterPage />
			},
			{
				path: "reviews/:bookId",
				element: <ReviewsPage />
			},
			{
				path: "admin",
				element: <ManageLibraryPage />
			}
		]
	}
]

const router = createBrowserRouter(routes)
export default router
