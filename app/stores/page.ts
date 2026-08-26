import { defineStore } from 'pinia'
import { ref } from 'vue'

export type PageName =
	| 'home'
	| 'components'
	| 'typography'
	| 'articles'
	| 'article-detail'
	| 'login'
	| 'dashboard'
	| 'settings'

export const usePageStore = defineStore('page', () => {
	const currentPage = ref<PageName>('home')
	const selectedArticleId = ref<number | null>(1)

	function navigate(page: PageName, articleId?: number) {
		currentPage.value = page
		if (articleId !== undefined) {
			selectedArticleId.value = articleId
		}
		// Scroll to top on navigation
		if (typeof window !== 'undefined') {
			window.scrollTo({ top: 0, behavior: 'smooth' })
		}
	}

	return {
		currentPage,
		selectedArticleId,
		navigate,
	}
})
