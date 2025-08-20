// Category mapping utilities
export const categoryMapping = {
	All: "All",
	"Front End": "FE",
	"Back End": "BE",
	Data: "Data",
	DevOps: "DevOps"
} as const

export type CategoryDisplayName = keyof typeof categoryMapping
export type CategoryValue = (typeof categoryMapping)[CategoryDisplayName]

// Get database value from display name
export const getCategoryValue = (displayName: string): string => {
	return categoryMapping[displayName as CategoryDisplayName] || displayName
}

// Get display name from database value
export const getCategoryDisplayName = (value: string): string => {
	return (
		Object.keys(categoryMapping).find(
			key => categoryMapping[key as CategoryDisplayName] === value
		) || value
	)
}

// Get all category display names
export const getCategoryDisplayNames = (): string[] => {
	return Object.keys(categoryMapping)
}
