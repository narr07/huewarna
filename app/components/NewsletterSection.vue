<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const toast = useToast()

	const email = ref('')
	const c = computed(() => paletteStore.resolvedColors)

	function handleSubscribe() {
		if (email.value) {
			toast.add({
				title: 'Subscribed!',
				description: 'Thank you for subscribing to color inspiration updates.',
				color: 'success',
			})
			email.value = ''
		}
	}

	const newsletterHues = computed(() => [
		{
			title: 'Elements',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Link', hex: c.value.primary },
				{ role: 'Card background', hex: c.value.surface },
				{ role: 'Card headline', hex: c.value.text },
				{ role: 'Card paragraph', hex: c.value.textMuted },
			],
		},
		{
			title: 'Newsletter',
			items: [
				{ role: 'Background', hex: c.value.primary },
				{ role: 'Form input', hex: c.value.surfaceAlt },
				{ role: 'Label & placeholder', hex: c.value.textMuted },
				{ role: 'Form button', hex: c.value.primary },
				{ role: 'Form button text', hex: c.value.primaryText },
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
			<!-- Newsletter Card -->
			<div
				class="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-sm"
				:style="{ backgroundColor: c.surface }"
			>
				<div
					class="absolute -top-12 -right-12 w-48 h-48 rounded-full opacity-10 pointer-events-none"
					:style="{ backgroundColor: c.primary }"
				/>
				<div
					class="absolute -bottom-12 -left-12 w-48 h-48 rounded-full opacity-10 pointer-events-none"
					:style="{ backgroundColor: c.accent }"
				/>

				<div class="max-w-xl mx-auto relative z-10 space-y-4">
					<span
						class="inline-block px-3 py-1 rounded-full text-xs font-bold shadow-xs"
						:style="{
							backgroundColor: c.accent + '20',
							color: c.accent,
						}"
					>
						STAY UPDATED
					</span>

					<h2
						class="text-2xl md:text-3xl font-extrabold tracking-tight"
						:style="{ color: c.text }"
					>
						Get Weekly Palette Inspiration
					</h2>

					<p
						class="text-xs md:text-sm leading-relaxed"
						:style="{ color: c.textMuted }"
					>
						Subscribe to receive curated color combinations, UI accessibility tips, and design breakdown articles straight to your inbox.
					</p>

					<form
						class="flex flex-col sm:flex-row items-center gap-2.5 pt-2 max-w-md mx-auto"
						@submit.prevent="handleSubscribe"
					>
						<input
							v-model="email"
							type="email"
							placeholder="Enter your email address..."
							required
							class="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all shadow-xs"
							:style="{
								backgroundColor: c.surfaceAlt,
								border: `1px solid ${c.border}`,
								color: c.text,
							}"
						/>
						<button
							type="submit"
							class="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm shrink-0 transition-transform hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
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

			<!-- Contextual Hues Breakdown (Elements & Newsletter) -->
			<SectionHues :categories="newsletterHues" />
		</div>
	</section>
</template>
