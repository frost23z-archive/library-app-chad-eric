interface LoadingSpinnerProps {
	size?: "sm" | "md" | "lg"
	className?: string
	message?: string
}

export default function LoadingSpinner({
	size = "md",
	className = "",
	message
}: LoadingSpinnerProps) {
	const sizeClasses = {
		sm: "h-6 w-6",
		md: "h-12 w-12",
		lg: "h-16 w-16"
	}

	return (
		<div className={`flex flex-col justify-center items-center ${className}`}>
			<div
				className={`animate-spin rounded-full border-b-2 border-purple-600 ${sizeClasses[size]}`}
			/>
			{message && <p className="mt-4 text-gray-600 text-center">{message}</p>}
		</div>
	)
}

// Alternative compact spinner for inline use
export function InlineSpinner({
	size = "sm",
	className = ""
}: Pick<LoadingSpinnerProps, "size" | "className">) {
	const sizeClasses = {
		sm: "h-4 w-4",
		md: "h-6 w-6",
		lg: "h-8 w-8"
	}

	return (
		<div
			className={`animate-spin rounded-full border-b-2 border-purple-600 ${sizeClasses[size]} ${className}`}
		/>
	)
}
