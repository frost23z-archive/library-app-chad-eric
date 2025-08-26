import type { ReactNode } from "react"

interface ContainerProps {
	children: ReactNode
	size?: "sm" | "md" | "lg" | "xl" | "full"
	className?: string
}

interface SectionProps extends ContainerProps {
	background?: "white" | "gray" | "gradient-purple" | "gradient-blue"
	padding?: "sm" | "md" | "lg" | "xl"
}

const containerSizes = {
	sm: "max-w-2xl",
	md: "max-w-4xl",
	lg: "max-w-6xl",
	xl: "max-w-7xl",
	full: "max-w-full"
}

const sectionBackgrounds = {
	white: "bg-white",
	gray: "bg-gradient-to-b from-gray-50 to-white",
	"gradient-purple": "bg-gradient-to-br from-purple-50 to-blue-50",
	"gradient-blue": "bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-800"
}

const sectionPadding = {
	sm: "py-8",
	md: "py-12",
	lg: "py-16",
	xl: "py-20"
}

// Basic Container Component
export default function Container({ children, size = "xl", className = "" }: ContainerProps) {
	return (
		<div className={`container mx-auto px-4 ${containerSizes[size]} ${className}`.trim()}>
			{children}
		</div>
	)
}

// Section Wrapper Component
export function Section({
	children,
	background = "white",
	padding = "lg",
	size = "xl",
	className = ""
}: SectionProps) {
	return (
		<section
			className={`${sectionBackgrounds[background]} ${sectionPadding[padding]} ${className}`.trim()}
		>
			<Container size={size}>{children}</Container>
		</section>
	)
}

// Page Wrapper Component
export function PageWrapper({
	children,
	className = ""
}: {
	children: ReactNode
	className?: string
}) {
	return (
		<div className={`min-h-screen bg-gradient-to-b from-gray-50 to-white ${className}`.trim()}>
			{children}
		</div>
	)
}
