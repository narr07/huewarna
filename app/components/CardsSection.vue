<script setup lang="ts">
	import { computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const c = computed(() => paletteStore.resolvedColors)

	const cards = [
		{
			icon: 'i-lucide-palette',
			title: 'Color Palettes',
			description:
				'Curated color combinations that work beautifully together for any project.',
		},
		{
			icon: 'i-lucide-layout',
			title: 'UI Components',
			description:
				'See how colors apply to real interface elements like cards, buttons, and tables.',
		},
		{
			icon: 'i-lucide-code',
			title: 'Developer Ready',
			description:
				'Copy color codes instantly. All palettes are reactive and export-ready in Nuxt UI.',
		},
		{
			icon: 'i-lucide-image',
			title: 'Illustration & Design',
			description:
				'Perfect for web and illustration projects with cohesive color harmony.',
		},
	]

	const cardsHues = computed(() => [
		{
			title: '',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Card background', hex: c.value.surface },
				{ role: 'Card headline', hex: c.value.text },
				{ role: 'Card paragraph', hex: c.value.textMuted },
				{ role: 'Card tag background', hex: c.value.surfaceAlt },
				{ role: 'Card tag text', hex: c.value.primary },
				{ role: 'Card highlight', hex: c.value.accent },
			],
		},
	])
</script>

<template>
	<section
		class="px-6 py-12 md:px-12 md:py-16 transition-colors"
		:style="{ backgroundColor: c.background }"
	>
		<div class="max-w-5xl mx-auto space-y-12">
			<div>
				<h2
					class="text-2xl md:text-3xl font-extrabold mb-2 tracking-tight"
					:style="{ color: c.text }"
				>
					See Colors in Action
				</h2>
				<p
					class="mb-8 text-sm"
					:style="{ color: c.textMuted }"
				>
					Every color role is demonstrated below with real UI patterns in Nuxt UI
				</p>

				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
					<div
						v-for="(card, i) in cards"
						:key="i"
						class="rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer group shadow-sm flex flex-col justify-between"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<div>
							<div
								class="w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-sm"
								:style="{ backgroundColor: c.primary }"
							>
								<UIcon
									:name="card.icon"
									class="w-5 h-5"
									:style="{ color: c.primaryText }"
								/>
							</div>
							<h3
								class="font-bold text-sm mb-1.5"
								:style="{ color: c.text }"
							>
								{{ card.title }}
							</h3>
							<p
								class="text-xs leading-relaxed"
								:style="{ color: c.textMuted }"
							>
								{{ card.description }}
							</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Contextual Hues Breakdown (Cards & Containers) -->
			<SectionHues :categories="cardsHues" />
		</div>
	</section>
</template>
