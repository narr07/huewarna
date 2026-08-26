<script setup lang="ts">
	import { computed, ref } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const toast = useToast()

	const c = computed(() => paletteStore.resolvedColors)
	const selectedEmotion = ref<string | null>(null)

	const psychologyColors = [
		{
			name: 'Red',
			type: 'Primary color',
			hex: '#E53E3E',
			description:
				'Red is a very emotionally & visually intense color that can actually have a physical effect on people by raising their metabolism, respiration, heart rate, as well as making them hungry. Combined with being attention grabbing, red is widely used in fast food chains and high-impact calls-to-action.',
			associations: ['Courage', 'Power', 'Strength', 'Danger', 'Love', 'Passion', 'Romance'],
		},
		{
			name: 'Yellow',
			type: 'Primary color',
			hex: '#ECC94B',
			description:
				'It’s all about the sun, baby! Yellow is a bright & energizing color that evokes feelings of happiness & positivity. It grabs attention for calls-to-action and warning signs. Studies show high saturated yellow can be stimulating, so balanced accents work best.',
			associations: ['Sunshine', 'Childish', 'Fun', 'Happiness', 'Optimism', 'Positivity', 'Caution'],
		},
		{
			name: 'Blue',
			type: 'Primary color',
			hex: '#3182CE',
			description:
				'Blue is a very calming color and can slow metabolism. It is a broadly appealing color globally, which is why technology giants and corporate brands like Facebook, Twitter, and IBM rely on blue for trust, stability, and dependability.',
			associations: ['Calmness', 'Tranquility', 'Stability', 'Loyalty', 'Faith', 'Productivity'],
		},
		{
			name: 'Green',
			type: 'Secondary color',
			hex: '#38A169',
			description:
				'Green is the color of nature. It’s soothing on the eyes and can promote healing, lower blood pressure, and calm the mind. Green is a great choice if your brand is associated with nature, environment, health, wellness, or finance.',
			associations: ['Nature', 'Health', 'Environment', 'Cleanliness', 'Safety', 'Growth', 'Money'],
		},
		{
			name: 'Orange',
			type: 'Secondary color',
			hex: '#DD6B20',
			description:
				'Orange is the less aggressive, friendly sibling of red. Highly visible and full of enthusiastic energy, it makes for great buttons and interactive triggers that invite exploration and playful creativity.',
			associations: ['Friendliness', 'Energy', 'Adventure', 'Enthusiasm', 'Creativity', 'Fun', 'DIY'],
		},
		{
			name: 'Purple',
			type: 'Secondary color',
			hex: '#805AD5',
			description:
				'Purple has a rich history as the color of royalty, luxury, and prestige. It is deeply connected with magic, spirituality, nobility, and sophistication. Purple works exquisitely for high-end luxury products and creative apps.',
			associations: ['Royalty', 'Luxury', 'Sophistication', 'Magic', 'Spirituality', 'Prestige'],
		},
		{
			name: 'White',
			type: 'Neutral color',
			hex: '#F7FAFC',
			description:
				'White is the clean canvas color that symbolizes purity, simplicity, and modern elegance. It provides high contrast against saturated hues, allowing interfaces to breathe with spacious aesthetic clarity.',
			associations: ['Innocence', 'Purity', 'Cleanliness', 'Simplicity', 'Clarity', 'Modernity'],
		},
		{
			name: 'Black',
			type: 'Neutral color',
			hex: '#1A202C',
			description:
				'Black conveys high elegance, authority, luxury, and bold contrast. On the web and in dark mode designs, rich blacks and deep charcoals anchor typography and create immersive, sleek digital experiences.',
			associations: ['Power', 'Elegance', 'Sophistication', 'Mystery', 'Boldness', 'Formality'],
		},
	]

	function generateMoodPalette(item: (typeof psychologyColors)[0]) {
		const newId = `p_mood_${Date.now()}`
		paletteStore.palettes.push({
			id: newId,
			name: `${item.name} Mood`,
			colors: [
				{ id: `c_${Date.now()}_1`, key: 'background', label: 'Background', hex: '#FAF9F6' },
				{ id: `c_${Date.now()}_2`, key: 'surface', label: 'Surface', hex: '#FFFFFF' },
				{ id: `c_${Date.now()}_3`, key: 'surfaceAlt', label: 'Surface Alt', hex: '#F0F0F0' },
				{ id: `c_${Date.now()}_4`, key: 'text', label: 'Headline', hex: '#1A202C' },
				{ id: `c_${Date.now()}_5`, key: 'textMuted', label: 'Paragraph', hex: '#718096' },
				{ id: `c_${Date.now()}_6`, key: 'primary', label: 'Primary', hex: item.hex },
				{ id: `c_${Date.now()}_7`, key: 'primaryText', label: 'Primary Text', hex: '#FFFFFF' },
				{ id: `c_${Date.now()}_8`, key: 'accent', label: 'Accent', hex: item.hex === '#3182CE' ? '#ECC94B' : '#3182CE' },
				{ id: `c_${Date.now()}_9`, key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
				{ id: `c_${Date.now()}_10`, key: 'border', label: 'Border', hex: '#E2E8F0' },
			],
			assignments: {},
		})
		paletteStore.setActivePalette(newId)
		toast.add({
			title: 'Emotion Palette Applied!',
			description: `Applied ${item.name} theme based on its emotional psychology.`,
			color: 'success',
		})
	}

	const psychologyHues = computed(() => [
		{
			title: 'Elements',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Card background', hex: c.value.surface },
				{ role: 'Card headline', hex: c.value.text },
				{ role: 'Card paragraph', hex: c.value.textMuted },
			],
		},
		{
			title: 'Cards & Psychology Swatches',
			items: [
				{ role: 'Card highlight', hex: c.value.accent },
				{ role: 'Card tag background', hex: c.value.surfaceAlt },
				{ role: 'Card tag text', hex: c.value.primary },
				{ role: 'Button', hex: c.value.primary },
				{ role: 'Button text', hex: c.value.primaryText },
			],
		},
	])
</script>

<template>
	<section
		class="px-6 py-14 md:px-12 md:py-20 transition-colors border-t"
		:style="{
			backgroundColor: c.background,
			borderColor: c.border + '60',
		}"
	>
		<div class="max-w-5xl mx-auto space-y-12">
			<!-- Header -->
			<div class="max-w-2xl">
				<span
					class="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 shadow-xs"
					:style="{
						backgroundColor: c.accent + '20',
						color: c.accent,
					}"
				>
					EMOTIONS & BRANDING
				</span>
				<h2
					class="text-3xl md:text-4xl font-extrabold tracking-tight"
					:style="{ color: c.text }"
				>
					The Psychology of Color
				</h2>
				<p
					class="text-sm md:text-base mt-2 leading-relaxed"
					:style="{ color: c.textMuted }"
				>
					Each color portrays a different feeling or emotion. By understanding the psychology of color, you can choose a palette that resonates with your target audience and conveys the exact vibe you desire.
				</p>
			</div>

			<!-- Psychology Cards Grid -->
			<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div
					v-for="item in psychologyColors"
					:key="item.name"
					class="rounded-3xl p-6 md:p-7 border-2 shadow-sm flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg group"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="space-y-4">
						<!-- Card Top: Color Badge + Name -->
						<div class="flex items-center justify-between gap-3">
							<div class="flex items-center gap-3">
								<div
									class="w-7 h-7 rounded-full border-2 shadow-xs group-hover:scale-110 transition-transform shrink-0"
									:style="{
										backgroundColor: item.hex,
										borderColor: c.text + '30',
									}"
								/>
								<div>
									<h3
										class="text-xl font-extrabold tracking-tight"
										:style="{ color: c.text }"
									>
										{{ item.name }}
									</h3>
									<span
										class="text-[11px] font-medium"
										:style="{ color: c.textMuted }"
									>
										{{ item.type }}
									</span>
								</div>
							</div>

							<button
								type="button"
								class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1 shadow-xs"
								:style="{
									backgroundColor: item.hex + '18',
									borderColor: item.hex + '40',
									color: item.hex,
								}"
								:title="`Test ${item.name} palette vibe on the site`"
								@click="generateMoodPalette(item)"
							>
								<UIcon name="i-lucide-play" class="w-3 h-3" />
								<span>Try {{ item.name }}</span>
							</button>
						</div>

						<!-- Description -->
						<p
							class="text-xs md:text-sm leading-relaxed"
							:style="{ color: c.textMuted }"
						>
							{{ item.description }}
						</p>

						<!-- Often Associated With Tags -->
						<div>
							<h4
								class="text-[11px] font-extrabold uppercase tracking-wider mb-2"
								:style="{ color: c.text }"
							>
								Often associated with:
							</h4>
							<div class="flex flex-wrap gap-1.5">
								<span
									v-for="tag in item.associations"
									:key="tag"
									class="text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-colors shadow-2xs"
									:style="{
										backgroundColor: c.surfaceAlt,
										borderColor: c.border,
										color: c.text,
									}"
								>
									{{ tag }}
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Contextual Section Hues -->
			<SectionHues :categories="psychologyHues" />
		</div>
	</section>
</template>
