<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const c = computed(() => paletteStore.resolvedColors)

	// Interactive Typography Playground
	const sampleText = ref('The quick brown fox jumps over the lazy dog.')
	const sampleSize = ref(28) // in px
	const sampleWeight = ref('700') // 300 - 900
	const sampleTracking = ref('tight') // tighter, tight, normal, wide, wider

	const typeHues = computed(() => [
		{
			title: 'Typography Elements',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Link & Accents', hex: c.value.primary },
				{ role: 'Quote Stroke', hex: c.value.accent },
			],
		},
	])
</script>

<template>
	<div class="flex-1 flex flex-col">
		<!-- Header Banner -->
		<section
			class="px-6 py-12 md:px-12 md:py-16 border-b transition-colors"
			:style="{
				backgroundColor: c.background,
				borderColor: c.border,
			}"
		>
			<div class="max-w-5xl mx-auto space-y-3">
				<span
					class="inline-block px-3 py-1 rounded-full text-xs font-bold shadow-xs"
					:style="{
						backgroundColor: c.accent + '18',
						color: c.accent,
					}"
				>
					TYPOGRAPHY & TEXT SYSTEM
				</span>
				<h1
					class="text-3xl md:text-5xl font-extrabold tracking-tight"
					:style="{ color: c.text }"
				>
					Nuxt UI Typography System
				</h1>
				<p
					class="text-sm md:text-base max-w-2xl leading-relaxed font-normal"
					:style="{ color: c.textMuted }"
				>
					A clean, hierarchical typography guide designed for optimal contrast, rhythmic vertical spacing, and WCAG AA accessibility across all screen sizes.
				</p>
			</div>
		</section>

		<!-- Main Typography Showcase -->
		<div
			class="px-6 py-12 md:px-12 md:py-16 transition-colors"
			:style="{ backgroundColor: c.background }"
		>
			<div class="max-w-5xl mx-auto space-y-12">
				<!-- Interactive Type Tester Playground -->
				<div
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-bold flex items-center gap-2" :style="{ color: c.text }">
							<span>🔤</span> Interactive Type Playground
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }"
						>
							Test live font sizes, weights, and tracking with the active palette colors
						</p>
					</div>

					<div class="space-y-4">
						<input
							v-model="sampleText"
							type="text"
							placeholder="Type your preview text here..."
							class="w-full px-4 py-3 rounded-xl text-sm outline-none border shadow-xs"
							:style="{
								backgroundColor: c.surfaceAlt,
								borderColor: c.border,
								color: c.text,
							}"
						/>

						<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
							<!-- Font Size Slider -->
							<div class="p-3.5 rounded-2xl border" :style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }">
								<div class="flex justify-between items-center text-xs font-bold mb-1.5" :style="{ color: c.text }">
									<span>Size</span>
									<span class="font-mono">{{ sampleSize }}px</span>
								</div>
								<input
									v-model.number="sampleSize"
									type="range"
									min="12"
									max="72"
									class="w-full h-2 rounded-lg cursor-pointer accent-blue-600"
								/>
							</div>

							<!-- Font Weight -->
							<div class="p-3.5 rounded-2xl border" :style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }">
								<div class="flex justify-between items-center text-xs font-bold mb-1.5" :style="{ color: c.text }">
									<span>Weight</span>
									<span class="font-mono font-bold">{{ sampleWeight }}</span>
								</div>
								<select
									v-model="sampleWeight"
									class="w-full text-xs p-1.5 rounded-lg border outline-none cursor-pointer"
									:style="{ backgroundColor: c.surface, borderColor: c.border, color: c.text }"
								>
									<option value="300">300 - Light</option>
									<option value="400">400 - Regular</option>
									<option value="500">500 - Medium</option>
									<option value="600">600 - SemiBold</option>
									<option value="700">700 - Bold</option>
									<option value="800">800 - ExtraBold</option>
									<option value="900">900 - Black</option>
								</select>
							</div>

							<!-- Letter Spacing -->
							<div class="p-3.5 rounded-2xl border" :style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }">
								<div class="flex justify-between items-center text-xs font-bold mb-1.5" :style="{ color: c.text }">
									<span>Tracking</span>
									<span class="font-mono">{{ sampleTracking }}</span>
								</div>
								<select
									v-model="sampleTracking"
									class="w-full text-xs p-1.5 rounded-lg border outline-none cursor-pointer"
									:style="{ backgroundColor: c.surface, borderColor: c.border, color: c.text }"
								>
									<option value="tighter">Tighter</option>
									<option value="tight">Tight (Default)</option>
									<option value="normal">Normal</option>
									<option value="wide">Wide</option>
									<option value="widest">Widest</option>
								</select>
							</div>
						</div>

						<!-- Live Output Sandbox Box -->
						<div
							class="p-6 rounded-2xl border min-h-32 flex items-center justify-center text-center overflow-x-auto shadow-inner"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<p
								:class="[`tracking-${sampleTracking}`]"
								:style="{
									fontSize: `${sampleSize}px`,
									fontWeight: sampleWeight,
									color: c.text,
									lineHeight: 1.2,
								}"
							>
								{{ sampleText || 'Sample preview text' }}
							</p>
						</div>
					</div>
				</div>

				<!-- Heading Hierarchy Section -->
				<div
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-bold flex items-center gap-2" :style="{ color: c.text }">
							<span>📐</span> Heading Hierarchy (H1 - H6)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Semantic scale and typographic proportions
						</p>
					</div>

					<div class="space-y-6">
						<!-- Display 1 -->
						<div class="space-y-1">
							<div class="flex items-center justify-between text-xs font-mono" :style="{ color: c.textMuted }">
								<span>Display / Hero</span>
								<span>text-5xl md:text-6xl • font-black</span>
							</div>
							<h1 class="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight" :style="{ color: c.text }">
								Experience Color in Context
							</h1>
						</div>

						<!-- H1 -->
						<div class="space-y-1 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="flex items-center justify-between text-xs font-mono" :style="{ color: c.textMuted }">
								<span>Heading 1 (&lt;h1&gt;)</span>
								<span>text-3xl md:text-4xl • font-extrabold</span>
							</div>
							<h1 class="text-3xl md:text-4xl font-extrabold tracking-tight" :style="{ color: c.text }">
								Harmonious Palette Architecture
							</h1>
						</div>

						<!-- H2 -->
						<div class="space-y-1 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="flex items-center justify-between text-xs font-mono" :style="{ color: c.textMuted }">
								<span>Heading 2 (&lt;h2&gt;)</span>
								<span>text-2xl md:text-3xl • font-bold</span>
							</div>
							<h2 class="text-2xl md:text-3xl font-bold tracking-tight" :style="{ color: c.text }">
								Modern Interface Design System
							</h2>
						</div>

						<!-- H3 -->
						<div class="space-y-1 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="flex items-center justify-between text-xs font-mono" :style="{ color: c.textMuted }">
								<span>Heading 3 (&lt;h3&gt;)</span>
								<span>text-xl md:text-2xl • font-bold</span>
							</div>
							<h3 class="text-xl md:text-2xl font-bold tracking-tight" :style="{ color: c.text }">
								Accessibility and High Contrast Rules
							</h3>
						</div>

						<!-- H4 -->
						<div class="space-y-1 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="flex items-center justify-between text-xs font-mono" :style="{ color: c.textMuted }">
								<span>Heading 4 (&lt;h4&gt;)</span>
								<span>text-lg md:text-xl • font-semibold</span>
							</div>
							<h4 class="text-lg md:text-xl font-semibold tracking-tight" :style="{ color: c.text }">
								Component Level Color Mapping
							</h4>
						</div>

						<!-- H5 & H6 -->
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="space-y-1">
								<div class="text-xs font-mono" :style="{ color: c.textMuted }">
									Heading 5 • text-base font-semibold
								</div>
								<h5 class="text-base font-semibold" :style="{ color: c.text }">
									Sub-section Headline Item
								</h5>
							</div>
							<div class="space-y-1">
								<div class="text-xs font-mono" :style="{ color: c.textMuted }">
									Heading 6 • text-sm font-semibold
								</div>
								<h6 class="text-sm font-semibold" :style="{ color: c.text }">
									Small Card Heading Element
								</h6>
							</div>
						</div>
					</div>
				</div>

				<!-- Body, Lead, Blockquote & Lists -->
				<div
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-bold flex items-center gap-2" :style="{ color: c.text }">
							<span>📖</span> Paragraphs, Quotes, Code & Lists
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Editorial elements and long-form reading typography
						</p>
					</div>

					<div class="space-y-6">
						<!-- Lead Paragraph -->
						<div>
							<span class="text-xs font-mono font-bold" :style="{ color: c.primary }">Lead Text (text-lg)</span>
							<p class="text-base md:text-lg leading-relaxed mt-1" :style="{ color: c.text }">
								Color choices define the emotional atmosphere and visual hierarchy of your product. Thoughtful typography combined with harmonious palettes makes every interface delightful.
							</p>
						</div>

						<!-- Standard Body & Muted -->
						<div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div>
								<span class="text-xs font-mono font-bold" :style="{ color: c.text }">Standard Body (text-sm)</span>
								<p class="text-sm leading-relaxed mt-1" :style="{ color: c.text }">
									Body copy should be sized comfortably between 14px to 16px with a line-height of 1.5 to 1.7 to allow seamless reading across desktop and mobile viewports.
								</p>
							</div>

							<div>
								<span class="text-xs font-mono font-bold" :style="{ color: c.textMuted }">Muted Text (text-sm / muted)</span>
								<p class="text-sm leading-relaxed mt-1" :style="{ color: c.textMuted }">
									Secondary text helps establish subtle hierarchy for timestamps, captions, footnotes, and supplementary context without drawing undue attention.
								</p>
							</div>
						</div>

						<!-- Blockquote -->
						<div
							class="p-5 rounded-2xl border-l-4 shadow-xs"
							:style="{
								backgroundColor: c.surfaceAlt,
								borderLeftColor: c.primary,
								borderTop: `1px solid ${c.border}`,
								borderRight: `1px solid ${c.border}`,
								borderBottom: `1px solid ${c.border}`,
							}"
						>
							<p class="text-sm md:text-base italic font-medium leading-relaxed" :style="{ color: c.text }">
								"Simplicity is about subtracting the obvious and adding the meaningful. The right color in context tells a complete story without words."
							</p>
							<p class="text-xs font-bold mt-2" :style="{ color: c.primary }">
								— HueWarna Design System
							</p>
						</div>

						<!-- Lists & Inline Code -->
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="space-y-2">
								<span class="text-xs font-bold" :style="{ color: c.text }">Bullet Points & Highlights</span>
								<ul class="space-y-1.5 text-xs" :style="{ color: c.textMuted }">
									<li class="flex items-center gap-2">
										<div class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: c.primary }" />
										<span>Always check WCAG contrast ratio for body text</span>
									</li>
									<li class="flex items-center gap-2">
										<div class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: c.accent }" />
										<span>Use 60-30-10 distribution rule for UI balance</span>
									</li>
									<li class="flex items-center gap-2">
										<div class="w-1.5 h-1.5 rounded-full" :style="{ backgroundColor: c.primary }" />
										<span>Combine geometric headings with readable body sans</span>
									</li>
								</ul>
							</div>

							<div class="space-y-2">
								<span class="text-xs font-bold" :style="{ color: c.text }">Inline Code & Shortcuts</span>
								<p class="text-xs leading-relaxed" :style="{ color: c.textMuted }">
									Press <UKbd value="⌘" /> + <UKbd value="K" /> to trigger commands or install via <code class="px-1.5 py-0.5 rounded font-mono text-[11px]" :style="{ backgroundColor: c.surfaceAlt, color: c.primary }">bun install @nuxt/ui</code>.
								</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Contextual Section Hues -->
				<SectionHues :categories="typeHues" />
			</div>
		</div>
	</div>
</template>
