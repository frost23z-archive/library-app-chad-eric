interface ErrorMessageProps {
	message: string
	onRetry?: () => void
	className?: string
}

export default function ErrorMessage({ message, onRetry, className = "" }: ErrorMessageProps) {
	return (
		<div className={`text-center ${className}`}>
			<div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
				<div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-red-100 rounded-full">
					<svg
						className="w-6 h-6 text-red-600"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
				</div>
				<h3 className="text-lg font-semibold text-red-800 mb-2">Something went wrong</h3>
				<p className="text-red-600 mb-4">{message}</p>
				{onRetry && (
					<button
						onClick={onRetry}
						className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
					>
						Try Again
					</button>
				)}
			</div>
		</div>
	)
}
