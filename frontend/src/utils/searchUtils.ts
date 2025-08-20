// Search utility functions
import { getCategoryValue } from "./categoryUtils"

export interface SearchParams {
	searchQuery: string
	category: string
	currentPage: number
	booksPerPage: number
}

export const buildSearchUrl = (params: SearchParams): string => {
	const { searchQuery, category, currentPage, booksPerPage } = params
	const baseUrl = "http://localhost:8080/api/books"

	const hasSearchQuery = searchQuery && searchQuery.trim() !== ""
	const hasCategory = category && category !== "All"
	const categoryValue = hasCategory ? getCategoryValue(category) : ""

	const pageParam = `page=${currentPage - 1}&size=${booksPerPage}`

	if (hasSearchQuery && hasCategory) {
		// For combined search, we need to implement this properly in backend
		// For now, prioritize title search and note the limitation
		return `${baseUrl}/search/findByTitleContaining?title=${encodeURIComponent(searchQuery)}&${pageParam}`
	} else if (hasSearchQuery) {
		return `${baseUrl}/search/findByTitleContaining?title=${encodeURIComponent(searchQuery)}&${pageParam}`
	} else if (hasCategory) {
		return `${baseUrl}/search/findByCategory?category=${encodeURIComponent(categoryValue)}&${pageParam}`
	} else {
		return `${baseUrl}?${pageParam}`
	}
}

export const getSearchResultTitle = (
	searchQuery: string,
	category: string,
	totalElements: number
): string => {
	const hasSearchQuery = searchQuery && searchQuery.trim() !== ""
	const hasCategory = category && category !== "All"

	if (hasSearchQuery && hasCategory) {
		return `Search results for "${searchQuery}" in ${category}: (${totalElements})`
	} else if (hasSearchQuery) {
		return `Search results for "${searchQuery}": (${totalElements})`
	} else if (hasCategory) {
		return `Books in ${category} category: (${totalElements})`
	} else {
		return `All Books: (${totalElements})`
	}
}

export const getNoResultsTitle = (searchQuery: string, category: string): string => {
	const hasSearchQuery = searchQuery && searchQuery.trim() !== ""
	const hasCategory = category && category !== "All"

	if (hasSearchQuery && hasCategory) {
		return `No books found for "${searchQuery}" in ${category} category`
	} else if (hasSearchQuery) {
		return `No books found for "${searchQuery}"`
	} else if (hasCategory) {
		return `No books found in ${category} category`
	} else {
		return "No books available"
	}
}
