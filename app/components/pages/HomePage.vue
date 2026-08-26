<script setup lang="ts">
	import { computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore } from '~/stores/page'

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const c = computed(() => paletteStore.resolvedColors)
	const activePalette = computed(() => paletteStore.activePalette)

	const articles = [
		{
			id: 1,
			category: 'Design',
			title: 'The Art of Choosing the Perfect Color Palette',
			excerpt:
				'Discover how color harmony can transform your designs from ordinary to extraordinary with practical tips and techniques.',
			time: '5 min',
			author: 'Sarah Designer',
		},
		{
			id: 2,
			category: 'Tutorial',
			title: 'Building Accessible UIs with WCAG Guidelines',
			excerpt:
				'Learn the fundamentals of web accessibility and how to ensure your color choices meet contrast ratio requirements.',
			time: '8 min',
			author: 'Alex Dev',
		},
		{
			id: 3,
			category: 'Inspiration',
			title: '10 Stunning Dark Mode Designs That Work',
			excerpt:
				'Dark mode is more than just inverting colors. Explore designs that master the art of dark interfaces.',
			time: '4 min',
			author: 'Maya Creative',
		},
	]

	const stats = [
		{ value: '8+', label: 'Curated Palettes' },
		{ value: '3+', label: 'Colors per Palette' },
		{ value: '6', label: 'Interactive Demos' },
		{ value: '∞', label: 'Possibilities' },
	]
</script>

<template>
	<div class="flex-1 flex flex-col">
		<!-- Hero Section -->
		<section
			class="relative overflow-hidden px-6 py-16 md:px-12 md:py-24 transition-colors"
			:style="{ backgroundColor: c.background }"
		>
			<div
				class="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-15 pointer-events-none"
				:style="{ backgroundColor: c.primary }"
			/>
			<div
				class="absolute -bottom-16 -left-16 w-48 h-48 rounded-full opacity-10 pointer-events-none"
				:style="{ backgroundColor: c.accent }"
			/>

			<div class="max-w-3xl relative z-10 space-y-4">
				<div>
					<span
						class="inline-block px-3 py-1 rounded-full text-xs font-semibold shadow-xs"
						:style="{
							backgroundColor: c.primary,
							color: c.primaryText,
						}"
					>
						{{ activePalette.name }}
					</span>
				</div>

				<h1
					class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
					:style="{ color: c.text }"
				>
					Curated colors
					<span :style="{ color: c.primary }">in context.</span>
				</h1>

				<p
					class="text-base md:text-lg max-w-2xl leading-relaxed font-normal"
					:style="{ color: c.textMuted }"
				>
					Not sure what colors to use in your designs or where to use them?
					<strong>HueWarna</strong> is an interactive color palette platform that acts as a real-world example as to how the colors could be used across modern design systems and web apps.
				</p>

				<div class="flex flex-wrap items-center gap-3 pt-2">
					<button
						type="button"
						class="px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
						:style="{
							backgroundColor: c.primary,
							color: c.primaryText,
						}"
						@click="pageStore.navigate('articles')"
					>
						Try Changing the Palette!
					</button>

					<button
						type="button"
						class="px-6 py-3 rounded-xl font-bold text-sm border-2 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
						:style="{
							borderColor: c.accent,
							color: c.accent,
						}"
						@click="pageStore.navigate('login')"
					>
						See Login Demo
					</button>
				</div>
			</div>
		</section>

		<!-- Main Color Breakdown Section -->
		<ColorBreakdown />

		<!-- Color Terminology & Interactive Levers Sandbox Section -->
		<ColorTerminologySection />

		<!-- Color Psychology Section -->
		<ColorPsychologySection />

		<!-- Illustration & Context Section with Section Hues -->
		<IllustrationSection />

		<!-- Cards Feature Section with Section Hues -->
		<CardsSection />

		<!-- Who's Behind Happy Hues & Projects & Newsletter Section -->
		<AboutCreatorSection />

		<!-- Featured Articles Section -->
		<section
			class="px-6 py-14 md:px-12 md:py-20 transition-colors border-t"
			:style="{
				backgroundColor: c.surfaceAlt,
				borderColor: c.border + '60',
			}"
		>
			<div class="max-w-5xl mx-auto">
				<div class="flex items-center justify-between mb-8">
					<div>
						<h2
							class="text-2xl md:text-3xl font-extrabold tracking-tight"
							:style="{ color: c.text }"
						>
							Featured Articles
						</h2>
						<p
							class="text-xs md:text-sm mt-1"
							:style="{ color: c.textMuted }"
						>
							Deepen your design knowledge with curated color articles
						</p>
					</div>

					<button
						type="button"
						class="text-xs font-bold flex items-center gap-1 hover:underline cursor-pointer"
						:style="{ color: c.primary }"
						@click="pageStore.navigate('articles')"
					>
						View all
						<UIcon
							name="i-lucide-arrow-right"
							class="w-3.5 h-3.5"
						/>
					</button>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-3 gap-5">
					<div
						v-for="article in articles"
						:key="article.id"
						class="rounded-2xl border-2 p-6 cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-lg group flex flex-col justify-between shadow-xs"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
						@click="pageStore.navigate('article-detail', article.id)"
					>
						<div>
							<span
								class="inline-block px-2.5 py-1 rounded-md text-[10px] font-bold mb-3"
								:style="{
									backgroundColor: c.primary + '18',
									color: c.primary,
								}"
							>
								{{ article.category }}
							</span>

							<h3
								class="font-bold text-base mb-2 group-hover:underline line-clamp-2"
								:style="{ color: c.text }"
							>
								{{ article.title }}
							</h3>

							<p
								class="text-xs leading-relaxed mb-4 line-clamp-3"
								:style="{ color: c.textMuted }"
							>
								{{ article.excerpt }}
							</p>
						</div>

						<div
							class="flex items-center gap-3 text-[11px] pt-3 border-t"
							:style="{
								borderColor: c.border + '80',
								color: c.textMuted,
							}"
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
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- Quick Stats Section -->
		<section
			class="px-6 py-12 md:px-12 transition-colors border-t"
			:style="{
				backgroundColor: c.background,
				borderColor: c.border + '60',
			}"
		>
			<div class="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
				<div
					v-for="(s, idx) in stats"
					:key="idx"
					class="text-center p-4 rounded-2xl border"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div
						class="text-3xl md:text-4xl font-extrabold mb-1 tracking-tight"
						:style="{ color: c.primary }"
					>
						{{ s.value }}
					</div>
					<div
						class="text-xs font-semibold"
						:style="{ color: c.textMuted }"
					>
						{{ s.label }}
					</div>
				</div>
			</div>
		</section>
	</div>
</template>
