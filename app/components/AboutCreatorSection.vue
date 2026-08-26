<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const toast = useToast()

	const firstName = ref('')
	const email = ref('')

	const c = computed(() => paletteStore.resolvedColors)

	function handleSubscribe() {
		if (email.value) {
			toast.add({
				title: 'Subscribed to Next Projects!',
				description: `Thank you ${firstName.value || 'friend'}! You're on the list.`,
				color: 'success',
			})
			firstName.value = ''
			email.value = ''
		}
	}

	const sideProjects = [
		{
			name: 'Colorables',
			desc: 'Free printable coloring pages for adults & kids alike.',
			icon: '🎨',
			url: 'https://www.colorabl.es/',
		},
		{
			name: 'Acme Logos',
			desc: 'Professional placeholder logos for your design and web projects.',
			icon: '📐',
			url: 'http://acmelogos.com/',
		},
		{
			name: 'Blocks Wireframe',
			desc: 'Makes wireframing and prototyping as simple as drag & drop.',
			icon: '🧱',
			url: 'https://mackenziechild.podia.com/blocks-wireframing-kit-for-sketch',
		},
	]

	const creatorHues = computed(() => [
		{
			title: 'Elements',
			items: [
				{ role: 'Background', hex: c.value.surface },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Link', hex: c.value.primary },
				{ role: 'Card background', hex: c.value.surfaceAlt },
				{ role: 'Card headline', hex: c.value.text },
				{ role: 'Card paragraph', hex: c.value.textMuted },
			],
		},
		{
			title: 'Newsletter & Forms',
			items: [
				{ role: 'Background', hex: c.value.surface },
				{ role: 'Form input', hex: c.value.background },
				{ role: 'Label & placeholder', hex: c.value.textMuted },
				{ role: 'Form button', hex: c.value.primary },
				{ role: 'Form button text', hex: c.value.primaryText },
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
			<!-- Creator Intro Card -->
			<div
				class="rounded-3xl p-8 md:p-10 border-2 shadow-sm relative overflow-hidden"
				:style="{
					backgroundColor: c.surface,
					borderColor: c.border,
				}"
			>
				<div class="max-w-3xl space-y-4">
					<span
						class="inline-block px-3 py-1 rounded-full text-xs font-bold shadow-xs"
						:style="{
							backgroundColor: c.primary + '18',
							color: c.primary,
						}"
					>
						ABOUT THE MAKER
					</span>

					<h2
						class="text-3xl md:text-4xl font-extrabold tracking-tight"
						:style="{ color: c.text }"
					>
						The Vision Behind HueWarna
					</h2>

					<p
						class="text-sm md:text-base leading-relaxed"
						:style="{ color: c.textMuted }"
					>
						Welcome to <strong :style="{ color: c.text }">HueWarna</strong> (huewarna.permadi.dev)! Our goal with HueWarna is to bridge the gap between abstract color swatches and practical, real-world UI design.
					</p>

					<p
						class="text-sm md:text-base leading-relaxed"
						:style="{ color: c.textMuted }"
					>
						HueWarna provides not only curated color inspiration, but also real interactive demonstrations of how and where each color role functions across buttons, headlines, cards, inputs, tables, overlays, and marketing layouts with WCAG AA accessibility compliance.
					</p>
				</div>
			</div>

			<!-- Side Projects Showcase -->
			<div>
				<h3
					class="text-xl md:text-2xl font-extrabold mb-6 tracking-tight"
					:style="{ color: c.text }"
				>
					Some of my other projects
				</h3>

				<div class="grid grid-cols-1 md:grid-cols-3 gap-5">
					<a
						v-for="project in sideProjects"
						:key="project.name"
						:href="project.url"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-2xl p-6 border-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg group flex flex-col justify-between"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<div>
							<span class="text-3xl mb-3 block">{{ project.icon }}</span>
							<h4
								class="text-base font-bold group-hover:underline flex items-center justify-between"
								:style="{ color: c.text }"
							>
								{{ project.name }}
								<UIcon
									name="i-lucide-external-link"
									class="w-3.5 h-3.5 opacity-60 group-hover:opacity-100"
								/>
							</h4>
							<p
								class="text-xs leading-relaxed mt-2"
								:style="{ color: c.textMuted }"
							>
								{{ project.desc }}
							</p>
						</div>
					</a>
				</div>
			</div>

			<!-- Newsletter Section -->
			<div
				class="rounded-3xl p-8 md:p-10 border-2 shadow-sm"
				:style="{
					backgroundColor: c.surface,
					borderColor: c.border,
				}"
			>
				<div class="max-w-xl mx-auto text-center space-y-4">
					<h3
						class="text-2xl md:text-3xl font-extrabold tracking-tight"
						:style="{ color: c.text }"
					>
						Want to hear about what I build next?
					</h3>
					<p
						class="text-xs md:text-sm leading-relaxed"
						:style="{ color: c.textMuted }"
					>
						Subscribe to receive occasional updates about new design tools, palettes, and side projects.
					</p>

					<form
						class="flex flex-col sm:flex-row gap-2.5 pt-2 text-left"
						@submit.prevent="handleSubscribe"
					>
						<input
							v-model="firstName"
							type="text"
							placeholder="First name"
							class="w-full sm:w-1/3 px-3.5 py-2.5 rounded-xl text-xs outline-none shadow-xs border"
							:style="{
								backgroundColor: c.background,
								borderColor: c.border,
								color: c.text,
							}"
						/>
						<input
							v-model="email"
							type="email"
							required
							placeholder="Email address"
							class="w-full sm:w-2/3 px-3.5 py-2.5 rounded-xl text-xs outline-none shadow-xs border"
							:style="{
								backgroundColor: c.background,
								borderColor: c.border,
								color: c.text,
							}"
						/>
						<button
							type="submit"
							class="px-5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-transform hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
							:style="{
								backgroundColor: c.primary,
								color: c.primaryText,
							}"
						>
							Subscribe
						</button>
					</form>
				</div>
			</div>

			<!-- Contextual Section Hues -->
			<SectionHues :categories="creatorHues" />
		</div>
	</section>
</template>
