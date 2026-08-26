<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore } from '~/stores/page'

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const c = computed(() => paletteStore.resolvedColors)
	const liked = ref(false)

	const articlesMap: Record<
		number,
		{ category: string; title: string; author: string; time: string; date: string }
	> = {
		1: {
			category: 'Design',
			title: 'The Art of Choosing the Perfect Color Palette',
			author: 'Sarah Designer',
			time: '5 min',
			date: 'Jan 15, 2025',
		},
		2: {
			category: 'Tutorial',
			title: 'Building Accessible UIs with WCAG Guidelines',
			author: 'Alex Dev',
			time: '8 min',
			date: 'Jan 12, 2025',
		},
		3: {
			category: 'Inspiration',
			title: '10 Stunning Dark Mode Designs That Work',
			author: 'Maya Creative',
			time: '4 min',
			date: 'Jan 10, 2025',
		},
		4: {
			category: 'Design',
			title: 'Color Psychology in Brand Identity',
			author: 'Liam Brand',
			time: '6 min',
			date: 'Jan 8, 2025',
		},
		5: {
			category: 'Tutorial',
			title: 'CSS Custom Properties for Dynamic Theming',
			author: 'Chris Coder',
			time: '10 min',
			date: 'Jan 5, 2025',
		},
		6: {
			category: 'Inspiration',
			title: 'Minimalist Color Schemes for SaaS Products',
			author: 'Nina SaaS',
			time: '3 min',
			date: 'Jan 3, 2025',
		},
		7: {
			category: 'Design',
			title: 'Gradients That Don\'t Look Terrible',
			author: 'Oscar Gradient',
			time: '7 min',
			date: 'Dec 28, 2024',
		},
		8: {
			category: 'Tutorial',
			title: 'Implementing Theme Switching in Next.js & Nuxt',
			author: 'Rina Nuxt',
			time: '12 min',
			date: 'Dec 25, 2024',
		},
		9: {
			category: 'Inspiration',
			title: 'Nature-Inspired Palettes for Calm Interfaces',
			author: 'Eco Designer',
			time: '4 min',
			date: 'Dec 22, 2024',
		},
	}

	const articleId = computed(() => pageStore.selectedArticleId || 1)
	const meta = computed(() => articlesMap[articleId.value] || articlesMap[1])
</script>

<template>
	<div
		class="flex-1 flex flex-col transition-colors"
		:style="{ backgroundColor: c.background }"
	>
		<!-- Header Banner -->
		<section
			class="px-6 py-8 md:px-12 transition-colors"
			:style="{ backgroundColor: c.surfaceAlt }"
		>
			<div class="max-w-3xl mx-auto">
				<button
					type="button"
					class="flex items-center gap-1.5 text-xs font-semibold mb-4 transition-transform hover:-translate-x-1 cursor-pointer"
					:style="{ color: c.primary }"
					@click="pageStore.navigate('articles')"
				>
					<UIcon
						name="i-lucide-arrow-left"
						class="w-3.5 h-3.5"
					/>
					Back to Articles
				</button>

				<span
					class="inline-block px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider mb-3 shadow-sm"
					:style="{
						backgroundColor: c.primary + '20',
						color: c.primary,
					}"
				>
					{{ meta.category }}
				</span>

				<h1
					class="text-2xl md:text-3xl font-extrabold leading-tight mb-3 tracking-tight"
					:style="{ color: c.text }"
				>
					{{ meta.title }}
				</h1>

				<div
					class="flex flex-wrap items-center gap-3 text-xs"
					:style="{ color: c.textMuted }"
				>
					<span class="flex items-center gap-1">
						<UIcon
							name="i-lucide-user"
							class="w-3.5 h-3.5"
						/>
						{{ meta.author }}
					</span>
					<span class="flex items-center gap-1">
						<UIcon
							name="i-lucide-clock"
							class="w-3.5 h-3.5"
						/>
						{{ meta.time }}
					</span>
					<span class="flex items-center gap-1">
						<UIcon
							name="i-lucide-tag"
							class="w-3.5 h-3.5"
						/>
						{{ meta.date }}
					</span>
				</div>
			</div>
		</section>

		<!-- Article Body -->
		<section class="px-6 py-8 md:px-12 flex-1">
			<article class="max-w-3xl mx-auto space-y-6">
				<p
					class="text-sm leading-relaxed"
					:style="{ color: c.textMuted }"
				>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
				</p>

				<h2
					class="text-lg font-bold"
					:style="{ color: c.text }"
				>
					Understanding the Fundamentals
				</h2>

				<p
					class="text-sm leading-relaxed"
					:style="{ color: c.textMuted }"
				>
					Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam vitae erat cursus tellus posuere luctus. Donec mollis dolor risus. Ut mollis, ante id eleifend, urna erat feugiat est, eget luctus elit lacus id diam.
				</p>

				<!-- Blockquote -->
				<blockquote
					class="border-l-4 pl-4 py-2.5 my-5 rounded-r-xl"
					:style="{
						borderColor: c.accent,
						backgroundColor: c.accent + '0C',
					}"
				>
					<p
						class="text-sm italic leading-relaxed font-medium"
						:style="{ color: c.text }"
					>
						&ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
					</p>
					<cite
						class="text-xs mt-1 block not-italic font-normal"
						:style="{ color: c.textMuted }"
					>
						— Steve Jobs
					</cite>
				</blockquote>

				<h3
					class="text-base font-bold mb-2 mt-6"
					:style="{ color: c.text }"
				>
					Key Principles
				</h3>

				<ol
					class="list-decimal list-inside space-y-1.5 text-sm"
					:style="{ color: c.textMuted }"
				>
					<li>
						<strong :style="{ color: c.text }">Consistency</strong> — use colors consistently across all pages
					</li>
					<li>
						<strong :style="{ color: c.text }">Contrast</strong> — ensure readability with proper contrast ratios
					</li>
					<li>
						<strong :style="{ color: c.text }">Hierarchy</strong> — use color to establish visual hierarchy
					</li>
					<li>
						<strong :style="{ color: c.text }">Emotion</strong> — choose colors that evoke the right feelings
					</li>
				</ol>

				<!-- Code block mockup -->
				<div
					class="rounded-xl p-4 border font-mono text-xs shadow-sm"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<p :style="{ color: c.textMuted }">:root {</p>
					<p
						class="pl-4"
						:style="{ color: c.text }"
					>
						<span :style="{ color: c.primary }">--background</span>: {{ c.background }};
					</p>
					<p
						class="pl-4"
						:style="{ color: c.text }"
					>
						<span :style="{ color: c.primary }">--primary</span>: {{ c.primary }};
					</p>
					<p
						class="pl-4"
						:style="{ color: c.text }"
					>
						<span :style="{ color: c.primary }">--accent</span>: {{ c.accent }};
					</p>
					<p :style="{ color: c.textMuted }">}</p>
				</div>

				<p
					class="text-sm leading-relaxed"
					:style="{ color: c.textMuted }"
				>
					The most important insight is that
					<mark
						class="px-1.5 py-0.5 rounded font-medium"
						:style="{
							backgroundColor: c.primary + '25',
							color: c.text,
						}"
					>
						colors evoke emotions
					</mark>
					. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
				</p>

				<!-- Visual banner box -->
				<div
					class="rounded-2xl border overflow-hidden shadow-sm"
					:style="{ borderColor: c.border }"
				>
					<div
						class="h-48 md:h-64 flex items-center justify-center"
						:style="{ backgroundColor: c.surface }"
					>
						<div class="text-center">
							<div
								class="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center text-3xl shadow-sm"
								:style="{ backgroundColor: c.primary + '18' }"
							>
								🎨
							</div>
							<p
								class="text-xs font-semibold"
								:style="{ color: c.textMuted }"
							>
								Curated Nuxt UI Theme
							</p>
						</div>
					</div>
				</div>

				<!-- Interactions Footer -->
				<div
					class="flex items-center justify-between pt-5 border-t"
					:style="{ borderColor: c.border }"
				>
					<div class="flex items-center gap-3">
						<button
							type="button"
							class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer"
							:style="{
								backgroundColor: liked ? c.primary + '18' : 'transparent',
								color: liked ? c.primary : c.textMuted,
								border: `1px solid ${liked ? c.primary + '30' : c.border}`,
							}"
							@click="liked = !liked"
						>
							<UIcon
								:name="liked ? 'i-lucide-heart-handshake' : 'i-lucide-heart'"
								class="w-4 h-4"
							/>
							{{ liked ? 'Liked' : 'Like' }}
						</button>

						<button
							type="button"
							class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer"
							:style="{ color: c.textMuted }"
						>
							<UIcon
								name="i-lucide-message-circle"
								class="w-4 h-4"
							/>
							12
						</button>
					</div>

					<div class="flex items-center gap-2">
						<UButton
							variant="ghost"
							color="neutral"
							size="sm"
							icon="i-lucide-bookmark"
						/>
						<UButton
							variant="ghost"
							color="neutral"
							size="sm"
							icon="i-lucide-share-2"
						/>
					</div>
				</div>
			</article>
		</section>
	</div>
</template>
