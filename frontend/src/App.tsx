import { Outlet } from "react-router"
import "./App.css"
import Footer from "./components/layout/Footer"
import NavBar from "./components/layout/NavBar"

export default function App() {
	return (
		<div className="min-h-screen flex flex-col">
			<NavBar />
			<main className="flex-1">
				<Outlet />
			</main>
			<Footer />
		</div>
	)
}
