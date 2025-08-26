import { Outlet } from "react-router"
import "./App.css"
import Footer from "./layout/header&footer/Footer"
import NavBar from "./layout/header&footer/NavBar"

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
