import { useAuth0 } from "@auth0/auth0-react"
import { useEffect } from "react"
import { FaTimes, FaUser } from "react-icons/fa"

interface LoginModalProps {
	isOpen: boolean
	onClose: () => void
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
	const { loginWithPopup, isAuthenticated, isLoading } = useAuth0()

	useEffect(() => {
		if (isAuthenticated && isOpen) {
			onClose()
		}
	}, [isAuthenticated, isOpen, onClose])

	const handleLogin = async () => {
		try {
			await loginWithPopup()
		} catch (error) {
			console.error("Login failed:", error)
		}
	}

	if (!isOpen) return null

	return (
		<div className="fixed inset-0 z-50 overflow-y-auto">
			{/* Backdrop */}
			<div
				className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
				onClick={onClose}
			/>

			{/* Modal */}
			<div className="flex min-h-full items-center justify-center p-4">
				<div className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-sm sm:p-6">
					{/* Close button */}
					<button
						onClick={onClose}
						className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
					>
						<FaTimes className="h-6 w-6" />
					</button>

					{/* Content */}
					<div className="text-center">
						<div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 mb-4">
							<FaUser className="h-6 w-6 text-purple-600" />
						</div>

						<h3 className="text-lg font-medium leading-6 text-gray-900 mb-2">
							Sign in to your account
						</h3>

						<p className="text-sm text-gray-500 mb-6">
							Access your library account to borrow books, leave reviews, and more.
						</p>

						{isLoading ? (
							<div className="flex items-center justify-center py-4">
								<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
								<span className="ml-2 text-gray-600">Signing in...</span>
							</div>
						) : (
							<div className="space-y-3">
								<button
									onClick={handleLogin}
									className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
								>
									Sign in with Auth0
								</button>

								<button
									onClick={onClose}
									className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
								>
									Cancel
								</button>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}
