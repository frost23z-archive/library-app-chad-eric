import { useEffect } from "react"

interface NotificationModalProps {
	isOpen: boolean
	onClose: () => void
	title: string
	message: string
	type: "success" | "error"
	actionText?: string
}

export default function NotificationModal({
	isOpen,
	onClose,
	title,
	message,
	type,
	actionText = "OK"
}: NotificationModalProps) {
	const iconColor = type === "success" ? "text-green-600" : "text-red-600"
	const bgColor = type === "success" ? "bg-green-100" : "bg-red-100"
	const buttonColor =
		type === "success"
			? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
			: "bg-red-600 hover:bg-red-700 focus:ring-red-500"

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden"
		} else {
			document.body.style.overflow = "unset"
		}

		return () => {
			document.body.style.overflow = "unset"
		}
	}, [isOpen])

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose()
			}
		}

		if (isOpen) {
			document.addEventListener("keydown", handleEscape)
		}

		return () => {
			document.removeEventListener("keydown", handleEscape)
		}
	}, [isOpen, onClose])

	if (!isOpen) return null

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
			{/* Backdrop */}
			<div
				className="fixed inset-0 bg-black bg-opacity-25 transition-opacity"
				onClick={onClose}
			/>

			{/* Modal */}
			<div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left shadow-xl transition-all z-10">
				<div className="flex items-center">
					<div
						className={`flex h-10 w-10 items-center justify-center rounded-full ${bgColor}`}
					>
						{type === "success" ? (
							<svg
								className={`h-6 w-6 ${iconColor}`}
								fill="none"
								viewBox="0 0 24 24"
								strokeWidth="1.5"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M4.5 12.75l6 6 9-13.5"
								/>
							</svg>
						) : (
							<svg
								className={`h-6 w-6 ${iconColor}`}
								fill="none"
								viewBox="0 0 24 24"
								strokeWidth="1.5"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						)}
					</div>
					<h3 className="ml-3 text-lg font-medium leading-6 text-gray-900">{title}</h3>
				</div>

				<div className="mt-4">
					<p className="text-sm text-gray-500 whitespace-pre-line">{message}</p>
				</div>

				<div className="mt-6">
					<button
						type="button"
						className={`inline-flex justify-center rounded-md border border-transparent px-4 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${buttonColor}`}
						onClick={onClose}
					>
						{actionText}
					</button>
				</div>
			</div>
		</div>
	)
}
