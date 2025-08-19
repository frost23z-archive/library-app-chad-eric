import Carousel from "./components/Carousel"
import ExploreTopBook from "./components/ExploreTopBook"
import Heros from "./components/Heros"
import LibraryServices from "./components/LibraryServices"

export default function HomePage() {
	return (
		<main className="min-h-screen">
			<ExploreTopBook />
			<Carousel />
			<Heros />
			<LibraryServices />
		</main>
	)
}
