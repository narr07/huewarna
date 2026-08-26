<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore } from '~/stores/page'

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const c = computed(() => paletteStore.resolvedColors)

	const search = ref('')
	const activeCategory = ref('All')
	const categories = ['All', 'Design', 'Tutorial', 'Inspiration']

	const allArticles = [
		{
			id: 1,
			category: 'Design',
			title: 'The Art of Choosing the Perfect Color Palette',
			excerpt:
				'Discover how color harmony can transform your designs from ordinary to extraordinary with practical tips.',
			time: '5 min',
			author: 'Sarah Designer',
			date: 'Jan 15, 2025',
		},
		{
			id: 2,
			category: 'Tutorial',
			title: 'Building Accessible UIs with WCAG Guidelines',
			excerpt:
				'Learn the fundamentals of web accessibility and how to ensure your color choices meet contrast requirements.',
			time: '8 min',
			author: 'Alex Dev',
			date: 'Jan 12, 2025',
		},
		{
			id: 3,
			category: 'Inspiration',
			title: '10 Stunning Dark Mode Designs That Work',
			excerpt:
				'Dark mode is more than just inverting colors. Explore designs that master dark interfaces.',
			time: '4 min',
			author: 'Maya Creative',
			date: 'Jan 10, 2025',
		},
		{
			id: 4,
			category: 'Design',
			title: 'Color Psychology in Brand Identity',
			excerpt:
				'How top brands use color to evoke emotion and build recognition in their target audience.',
			time: '6 min',
			author: 'Liam Brand',
			date: 'Jan 8, 2025',
		},
		{
			id: 5,
			category: 'Tutorial',
			title: 'CSS Custom Properties for Dynamic Theming',
			excerpt:
				'Build flexible theme systems using CSS variables that respond to user preferences.',
			time: '10 min',
			author: 'Chris Coder',
			date: 'Jan 5, 2025',
		},
		{
			id: 6,
			category: 'Inspiration',
			title: 'Minimalist Color Schemes for SaaS Products',
			excerpt:
				'Why less is more when choosing colors for professional software interfaces.',
			time: '3 min',
			author: 'Nina SaaS',
			date: 'Jan 3, 2025',
		},
		{
			id: 7,
			category: 'Design',
			title: 'Gradients That Don\'t Look Terrible',
			excerpt:
				'A guide to creating subtle, professional gradients that enhance rather than distract.',
			time: '7 min',
			author: 'Oscar Gradient',
			date: 'Dec 28, 2024',
		},
		{
			id: 8,
			category: 'Tutorial',
			title: 'Implementing Theme Switching in Next.js & Nuxt',
			excerpt:
				'Step-by-step guide to adding light/dark mode and custom themes to your web application.',
			time: '12 min',
			author: 'Rina Nuxt',
			date: 'Dec 25, 2024',
		},
		{
			id: 9,
			category: 'Inspiration',
			title: 'Nature-Inspired Palettes for Calm Interfaces',
			excerpt:
				'Draw color inspiration from natural landscapes for soothing, trustworthy designs.',
			time: '4 min',
			author: 'Eco Designer',
			date: 'Dec 22, 2024',
		},
	]

	const filteredArticles = computed(() => {
		return allArticles.filter((a) => {
			const matchCategory =
				activeCategory.value === 'All' || a.category === activeCategory.value
			const q = search.value.toLowerCase().trim()
			const matchSearch =
				!q ||
				a.title.toLowerCase().includes(q) ||
				a.excerpt.toLowerCase().includes(q)
			return matchCategory && matchSearch
		})
	})
</script>

<template>
	<div
		class="flex-1 flex flex-col transition-colors"
		:style="{ backgroundColor: c.background }"
	>
		<!-- Header Banner -->
		<section
			class="px-6 py-10 md:px-12 transition-colors"
			:style="{ backgroundColor: c.surfaceAlt }"
		>
			<div class="max-w-5xl mx-auto">
				<h1
					class="text-2xl md:text-3xl font-extrabold mb-2 tracking-tight"
					:style="{ color: c.text }"
				>
					Articles
				</h1>
				<p
					class="text-sm mb-5"
					:style="{ color: c.textMuted }"
				>
					Explore design tips, tutorials, and color inspiration
				</p>

				<div class="relative max-w-md">
					<UIcon
						name="i-lucide-search"
						class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
						:style="{ color: c.textMuted }"
					/>
					<input
						v-model="search"
						type="text"
						placeholder="Search articles..."
						class="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
						:style="{
							backgroundColor: c.surface,
							border: `1px solid ${c.border}`,
							color: c.text,
						}"
					/>
				</div>
			</div>
		</section>

		<!-- Articles Content -->
		<section class="px-6 py-8 md:px-12 flex-1">
			<div class="max-w-5xl mx-auto">
				<!-- Category Filter Pills -->
				<div class="flex gap-2 mb-6 flex-wrap">
					<button
						v-for="cat in categories"
						:key="cat"
						type="button"
						class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-sm"
						:style="{
							backgroundColor: activeCategory === cat ? c.primary : c.surface,
							color: activeCategory === cat ? c.primaryText : c.textMuted,
							border: `1px solid ${activeCategory === cat ? c.primary : c.border}`,
						}"
						@click="activeCategory = cat"
					>
						{{ cat }}
					</button>
				</div>

				<!-- Article List -->
				<div class="space-y-3.5">
					<div
						v-for="article in filteredArticles"
						:key="article.id"
						class="rounded-2xl border p-4 md:p-5 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md group flex flex-col md:flex-row md:items-center justify-between gap-3"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
						@click="pageStore.navigate('article-detail', article.id)"
					>
						<div class="flex-1 min-w-0">
							<div class="flex items-center gap-2 mb-1.5">
								<span
									class="px-2 py-0.5 rounded text-[10px] font-bold"
									:style="{
										backgroundColor: c.accent + '18',
										color: c.accent,
									}"
								>
									{{ article.category }}
								</span>
								<span
									class="text-[10px]"
									:style="{ color: c.textMuted }"
								>
									{{ article.date }}
								</span>
							</div>

							<h3
								class="font-semibold text-sm mb-1 group-hover:underline"
								:style="{ color: c.text }"
							>
								{{ article.title }}
							</h3>

							<p
								class="text-xs leading-relaxed line-clamp-2"
								:style="{ color: c.textMuted }"
							>
								{{ article.excerpt }}
							</p>
						</div>

						<div
							class="flex items-center gap-3 text-[10px] shrink-0"
							:style="{ color: c.textMuted }"
						>
							<span class="flex items-center gap-1">
								<UIcon
									name="i-lucide-user"
									class="w-3 h-3"
								/>
								{{ article.author }}
							</span>
							<span class="flex items-center gap-1">
								<UIcon
									name="i-lucide-clock"
									class="w-3 h-3"
								/>
								{{ article.time }}
							</span>
							<UIcon
								name="i-lucide-arrow-right"
								class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
							/>
						</div>
					</div>
				</div>

				<div
					v-if="filteredArticles.length === 0"
					class="text-center py-16"
				>
					<UIcon
						name="i-lucide-search-x"
						class="w-10 h-10 mx-auto mb-3 opacity-40"
						:style="{ color: c.textMuted }"
					/>
					<p
						class="text-sm font-medium"
						:style="{ color: c.textMuted }"
					>
						No articles found matching your search.
					</p>
				</div>
			</div>
		</section>
	</div>
</template>
