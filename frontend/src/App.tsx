import "./App.css"
import Footer from "./layout/header&footer/Footer"
import NavBar from "./layout/header&footer/NavBar"
import HomePage from "./layout/homepage/Homepage"

export default function App() {
	return (
		<div className="min-h-screen flex flex-col">
			<NavBar />
			<div className="flex-1">
				<HomePage />
			</div>
			<Footer />
		</div>
	)
}
