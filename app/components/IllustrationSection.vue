<script setup lang="ts">
	import { computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const c = computed(() => paletteStore.resolvedColors)

	const illustrationHues = computed(() => [
		{
			title: 'Elements',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Button', hex: c.value.primary },
				{ role: 'Button text', hex: c.value.primaryText },
			],
		},
		{
			title: 'Illustration',
			items: [
				{ role: 'Stroke', hex: c.value.text },
				{ role: 'Main', hex: c.value.surface },
				{ role: 'Highlight', hex: c.value.background },
				{ role: 'Secondary', hex: c.value.accent },
				{ role: 'Tertiary', hex: c.value.primary },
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
					class="text-2xl md:text-3xl font-extrabold mb-8 tracking-tight"
					:style="{ color: c.text }"
				>
					Color in Context
				</h2>

				<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
					<!-- Profile Card -->
					<div
						class="rounded-2xl border overflow-hidden shadow-sm"
						:style="{ borderColor: c.border }"
					>
						<div
							class="h-24 relative"
							:style="{ backgroundColor: c.primary }"
						>
							<div
								class="absolute -bottom-8 left-6 w-16 h-16 rounded-2xl border-4 flex items-center justify-center text-xl font-bold shadow-md"
								:style="{
									borderColor: c.surface,
									backgroundColor: c.accent,
									color: c.accentText,
								}"
							>
								🎨
							</div>
						</div>

						<div
							class="pt-10 px-6 pb-6"
							:style="{ backgroundColor: c.surface }"
						>
							<h3
								class="font-bold text-base"
								:style="{ color: c.text }"
							>
								Happy Designer
							</h3>
							<p
								class="text-xs mt-0.5"
								:style="{ color: c.textMuted }"
							>
								Color enthusiast • Nuxt UI lover
							</p>
							<p
								class="text-xs mt-3 leading-relaxed"
								:style="{ color: c.textMuted }"
							>
								I create beautiful interfaces using harmonious color palettes. The right colors transform a design from good to extraordinary.
							</p>
							<div class="flex gap-2.5 mt-4">
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-semibold transition-transform hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
									:style="{
										backgroundColor: c.primary,
										color: c.primaryText,
									}"
								>
									Follow
								</button>
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-semibold border transition-transform hover:scale-105 active:scale-95 cursor-pointer"
									:style="{
										borderColor: c.border,
										color: c.textMuted,
										backgroundColor: 'transparent',
									}"
								>
									Message
								</button>
							</div>
						</div>
					</div>

					<!-- Pricing Card -->
					<div
						class="rounded-2xl border p-6 shadow-sm flex flex-col justify-between"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<div>
							<span
								class="inline-block px-2.5 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider mb-3 shadow-xs"
								:style="{
									backgroundColor: c.accent,
									color: c.accentText,
								}"
							>
								POPULAR
							</span>
							<div class="flex items-baseline gap-1 mb-1">
								<span
									class="text-3xl font-extrabold"
									:style="{ color: c.text }"
								>
									$29
								</span>
								<span
									class="text-xs font-medium"
									:style="{ color: c.textMuted }"
								>
									/month
								</span>
							</div>
							<p
								class="text-xs mb-4"
								:style="{ color: c.textMuted }"
							>
								Everything you need to create stunning color palettes
							</p>

							<ul class="space-y-2 mb-6">
								<li
									v-for="(item, i) in [
										'Unlimited palettes',
										'Flexible min 3 colors & no max',
										'Export to CSS, Tailwind, Nuxt UI',
										'Instant Live Previews',
									]"
									:key="i"
									class="flex items-center gap-2 text-xs"
									:style="{ color: c.text }"
								>
									<div
										class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0"
										:style="{
											backgroundColor: c.accent,
											color: c.accentText,
										}"
									>
										✓
									</div>
									{{ item }}
								</li>
							</ul>
						</div>

						<button
							type="button"
							class="w-full py-2.5 rounded-xl text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm cursor-pointer"
							:style="{
								backgroundColor: c.primary,
								color: c.primaryText,
							}"
						>
							Get Started
						</button>
					</div>

					<!-- Alert Styles Showcase -->
					<div
						class="rounded-2xl border p-6 md:col-span-2 shadow-sm"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<h3
							class="font-bold text-sm mb-3"
							:style="{ color: c.text }"
						>
							Alert Styles in Nuxt UI
						</h3>
						<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
							<div
								class="rounded-xl p-3.5 border shadow-xs"
								:style="{
									backgroundColor: c.primary + '15',
									borderColor: c.primary + '35',
								}"
							>
								<p
									class="text-xs font-bold mb-0.5"
									:style="{ color: c.primary }"
								>
									Primary Alert
								</p>
								<p
									class="text-[11px]"
									:style="{ color: c.textMuted }"
								>
									Something important happened with primary action!
								</p>
							</div>

							<div
								class="rounded-xl p-3.5 border shadow-xs"
								:style="{
									backgroundColor: c.accent + '15',
									borderColor: c.accent + '35',
								}"
							>
								<p
									class="text-xs font-bold mb-0.5"
									:style="{ color: c.accent }"
								>
									Accent Alert
								</p>
								<p
									class="text-[11px]"
									:style="{ color: c.textMuted }"
								>
									A successful operation or highlight occurred.
								</p>
							</div>

							<div
								class="rounded-xl p-3.5 border shadow-xs"
								:style="{
									backgroundColor: c.surfaceAlt,
									borderColor: c.border,
								}"
							>
								<p
									class="text-xs font-bold mb-0.5"
									:style="{ color: c.text }"
								>
									Neutral Info
								</p>
								<p
									class="text-[11px]"
									:style="{ color: c.textMuted }"
								>
									Here is some helpful background information.
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!-- Contextual Hues Breakdown (Elements & Illustration) -->
			<SectionHues :categories="illustrationHues" />
		</div>
	</section>
</template>
