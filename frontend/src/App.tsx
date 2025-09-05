import { Outlet } from "react-router"
import "./App.css"
import LoginModal from "./auth/LoginModal"
import { LoginModalProvider, useLoginModal } from "./auth/LoginModalContext"
import Footer from "./layout/header&footer/Footer"
import NavBar from "./layout/header&footer/NavBar"

function AppContent() {
	const { isLoginModalOpen, closeLoginModal } = useLoginModal()

	return (
		<div className="min-h-screen flex flex-col">
			<NavBar />
			<main className="flex-1">
				<Outlet />
			</main>
			<Footer />
			<LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
		</div>
	)
}

export default function App() {
	return (
		<LoginModalProvider>
			<AppContent />
		</LoginModalProvider>
	)
}
