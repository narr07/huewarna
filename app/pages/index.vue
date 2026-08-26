<script setup lang="ts">
	import { ref, computed, onMounted } from 'vue'
	import { useStorage } from '@vueuse/core'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore } from '~/stores/page'

	import PagesHomePage from '~/components/pages/HomePage.vue'
	import PagesComponentsPage from '~/components/pages/ComponentsPage.vue'
	import PagesTypographyPage from '~/components/pages/TypographyPage.vue'
	import PagesArticlesPage from '~/components/pages/ArticlesPage.vue'
	import PagesArticleDetailPage from '~/components/pages/ArticleDetailPage.vue'
	import PagesLoginPage from '~/components/pages/LoginPage.vue'
	import PagesDashboardPage from '~/components/pages/DashboardPage.vue'
	import PagesSettingsPage from '~/components/pages/SettingsPage.vue'

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const isMounted = ref(false)
	// Persist sidebar open state across refreshes
	const sidebarOpen = useStorage('happy-hues-sidebar-open', true)

	onMounted(() => {
		isMounted.value = true
	})

	const c = computed(() => paletteStore.resolvedColors)
</script>

<template>
	<div
		v-if="isMounted"
		class="min-h-screen flex flex-col font-sans transition-colors duration-200"
		:style="{ backgroundColor: c.background }"
	>
		<div class="flex flex-1 relative min-h-screen">
			<!-- Sidebar for Desktop & Mobile with Smooth Collapsible Transitions -->
			<aside
				class="fixed md:sticky top-0 left-0 h-screen z-40 transition-all duration-300 ease-in-out shrink-0"
				:class="[
					sidebarOpen
						? 'w-64 md:w-72 translate-x-0'
						: 'w-0 -translate-x-full md:translate-x-0 md:w-0 overflow-hidden pointer-events-none',
				]"
			>
				<PaletteSelector @close="sidebarOpen = false" />
			</aside>

			<!-- Mobile Backdrop Overlay -->
			<div
				v-if="sidebarOpen"
				class="fixed inset-0 z-30 bg-black/60 backdrop-blur-xs md:hidden transition-opacity"
				@click="sidebarOpen = false"
			/>

			<!-- Main Content View (Expands to 100% when sidebar is hidden) -->
			<div class="flex-1 flex flex-col min-w-0">
				<!-- Fixed / Sticky Top Navbar -->
				<NavBar
					:sidebar-open="sidebarOpen"
					@toggle-sidebar="sidebarOpen = !sidebarOpen"
				/>

				<main class="flex-1 flex flex-col min-w-0">
					<Transition
						name="page-fade"
						mode="out-in"
					>
						<component
							:is="
								pageStore.currentPage === 'home'
									? PagesHomePage
									: pageStore.currentPage === 'components'
										? PagesComponentsPage
										: pageStore.currentPage === 'typography'
											? PagesTypographyPage
											: pageStore.currentPage === 'articles'
												? PagesArticlesPage
												: pageStore.currentPage === 'article-detail'
													? PagesArticleDetailPage
													: pageStore.currentPage === 'login'
														? PagesLoginPage
														: pageStore.currentPage === 'dashboard'
															? PagesDashboardPage
															: PagesSettingsPage
							"
							:key="pageStore.currentPage"
						/>
					</Transition>
				</main>

				<Footer />
			</div>
		</div>
	</div>

	<!-- SSR / Hydration Fallback Loading State -->
	<div
		v-else
		class="min-h-screen flex items-center justify-center bg-[#FAF3E0]"
	>
		<div class="flex items-center gap-2 text-lg font-bold text-neutral-800 animate-pulse">
			<span>🎨</span> Loading Happy Hues Nuxt...
		</div>
	</div>
</template>

<style scoped>
	.page-fade-enter-active,
	.page-fade-leave-active {
		transition: opacity 0.2s ease, transform 0.2s ease;
	}

	.page-fade-enter-from {
		opacity: 0;
		transform: translateY(6px);
	}

	.page-fade-leave-to {
		opacity: 0;
		transform: translateY(-6px);
	}
</style>
