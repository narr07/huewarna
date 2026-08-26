<script setup lang="ts">
	import { computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore, type PageName } from '~/stores/page'

	const props = defineProps<{
		sidebarOpen: boolean
	}>()

	const emit = defineEmits<{
		(e: 'toggleSidebar'): void
	}>()

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const navItems: { page: PageName; label: string }[] = [
		{ page: 'home', label: 'Home' },
		{ page: 'components', label: 'Components' },
		{ page: 'typography', label: 'Typography' },
		{ page: 'articles', label: 'Articles' },
		{ page: 'login', label: 'Login' },
		{ page: 'dashboard', label: 'Dashboard' },
		{ page: 'settings', label: 'Settings' },
	]

	const c = computed(() => paletteStore.resolvedColors)
	const activePalette = computed(() => paletteStore.activePalette)
</script>

<template>
	<header
		class="sticky top-0 z-40 w-full px-4 md:px-6 py-3 flex items-center justify-between backdrop-blur-md transition-colors shadow-xs"
		:style="{
			backgroundColor: c.background + 'EE',
			borderBottom: `1px solid ${c.border}`,
		}"
	>
		<!-- Left: Sidebar Toggle Button & Logo -->
		<div class="flex items-center gap-2.5">
			<UTooltip :text="sidebarOpen ? 'Hide Palettes Sidebar' : 'Show Palettes Sidebar'">
				<button
					type="button"
					class="p-2 rounded-xl border flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs hover:scale-105 active:scale-95"
					:style="{
						backgroundColor: sidebarOpen ? c.surfaceAlt : c.primary + '15',
						borderColor: sidebarOpen ? c.border : c.primary + '40',
						color: sidebarOpen ? c.text : c.primary,
					}"
					@click="emit('toggleSidebar')"
				>
					<UIcon
						:name="sidebarOpen ? 'i-lucide-panel-left-close' : 'i-lucide-panel-left-open'"
						class="w-4 h-4"
					/>
				</button>
			</UTooltip>

			<div
				class="flex items-center gap-2 cursor-pointer select-none transition-transform hover:scale-105"
				@click="pageStore.navigate('home')"
			>
				<span class="text-xl">🎨</span>
				<h1
					class="text-sm md:text-base font-extrabold tracking-tight"
					:style="{ color: c.text }"
				>
					HueWarna
				</h1>
			</div>
		</div>

		<!-- Center: Navigation Links (Desktop) -->
		<nav class="hidden md:flex items-center gap-1.5">
			<button
				v-for="item in navItems"
				:key="item.page"
				type="button"
				class="relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer"
				:style="{
					color:
						pageStore.currentPage === item.page ||
						(item.page === 'articles' && pageStore.currentPage === 'article-detail')
							? c.primary
							: c.textMuted,
					backgroundColor:
						pageStore.currentPage === item.page ||
						(item.page === 'articles' && pageStore.currentPage === 'article-detail')
							? c.primary + '15'
							: 'transparent',
				}"
				@click="pageStore.navigate(item.page)"
			>
				{{ item.label }}
				<span
					v-if="
						pageStore.currentPage === item.page ||
						(item.page === 'articles' && pageStore.currentPage === 'article-detail')
					"
					class="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
					:style="{ backgroundColor: c.primary }"
				/>
			</button>
		</nav>

		<!-- Right: Active Palette Badge + Mobile Navigation -->
		<div class="flex items-center gap-2">
			<!-- Active Palette Badge -->
			<UBadge
				variant="subtle"
				size="sm"
				class="hidden sm:inline-flex text-xs font-semibold"
				:style="{
					backgroundColor: c.primary + '18',
					color: c.primary,
					borderColor: c.primary + '40',
				}"
			>
				{{ activePalette.name }}
			</UBadge>

			<!-- Mobile Select Navigation -->
			<div class="md:hidden">
				<select
					:value="pageStore.currentPage === 'article-detail' ? 'articles' : pageStore.currentPage"
					class="text-xs rounded-md px-2 py-1 outline-none cursor-pointer"
					:style="{
						backgroundColor: c.surface,
						border: `1px solid ${c.border}`,
						color: c.text,
					}"
					@change="(e) => pageStore.navigate((e.target as HTMLSelectElement).value as PageName)"
				>
					<option
						v-for="item in navItems"
						:key="item.page"
						:value="item.page"
					>
						{{ item.label }}
					</option>
				</select>
			</div>
		</div>
	</header>
</template>
