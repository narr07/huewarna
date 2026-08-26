<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { useClipboard } from '@vueuse/core'

	const paletteStore = usePaletteStore()
	const { copy } = useClipboard()
	const toast = useToast()

	const c = computed(() => paletteStore.resolvedColors)
	const copiedHex = ref<string | null>(null)

	// Interactive Color Levers (H, S, L)
	const baseHue = ref(123) // 0 - 360
	const baseSat = ref(45) // 0 - 100%
	const baseLight = ref(50) // 0 - 100%
	const tintAmount = ref(30) // 0 - 100%
	const shadeAmount = ref(35) // 0 - 100%
	const toneAmount = ref(35) // 0 - 100%

	// Helper to convert HSL to Hex
	function hslToHex(h: number, s: number, l: number): string {
		l /= 100
		const a = (s * Math.min(l, 1 - l)) / 100
		const f = (n: number) => {
			const k = (n + h / 30) % 12
			const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
			return Math.round(255 * color)
				.toString(16)
				.padStart(2, '0')
		}
		return `#${f(0)}${f(8)}${f(4)}`.toUpperCase()
	}

	// Calculate perceived luminance to ensure auto high-contrast text on swatches
	function getContrastTextColor(hex: string): string {
		const cleanHex = hex.replace('#', '')
		const r = parseInt(cleanHex.substring(0, 2), 16) || 0
		const g = parseInt(cleanHex.substring(2, 4), 16) || 0
		const b = parseInt(cleanHex.substring(4, 6), 16) || 0
		const yiq = (r * 299 + g * 587 + b * 114) / 1000
		return yiq >= 140 ? '#111827' : '#FFFFFF'
	}

	// Dynamic calculated colors from the levers
	const currentHueHex = computed(() => hslToHex(baseHue.value, baseSat.value, baseLight.value))
	const calculatedTintHex = computed(() =>
		hslToHex(
			baseHue.value,
			Math.max(8, baseSat.value - tintAmount.value * 0.4),
			Math.min(96, baseLight.value + tintAmount.value * 0.45),
		),
	)
	const calculatedShadeHex = computed(() =>
		hslToHex(
			baseHue.value,
			Math.min(100, baseSat.value + shadeAmount.value * 0.1),
			Math.max(8, baseLight.value - shadeAmount.value * 0.5),
		),
	)
	const calculatedToneHex = computed(() =>
		hslToHex(
			baseHue.value,
			Math.max(8, baseSat.value - toneAmount.value * 0.65),
			Math.max(20, Math.min(80, baseLight.value)),
		),
	)

	// Copy swatch hex to clipboard
	async function handleCopyHex(hex: string, label: string) {
		await copy(hex)
		copiedHex.value = hex
		toast.add({
			title: 'Hex Code Copied!',
			description: `${label} (${hex}) copied to clipboard.`,
			color: 'success',
		})
		setTimeout(() => {
			if (copiedHex.value === hex) {
				copiedHex.value = null
			}
		}, 1500)
	}

	// Dynamic Mood & Threshold Analysis
	const hueMoodInfo = computed(() => {
		const h = baseHue.value
		if (h >= 345 || h < 15) return { name: 'Bold Red', vibe: 'Passion & Urgency', rule: 'Best for CTAs & alerts' }
		if (h >= 15 && h < 45) return { name: 'Warm Orange', vibe: 'Energy & Creativity', rule: 'Great for buttons & highlights' }
		if (h >= 45 && h < 70) return { name: 'Bright Yellow', vibe: 'Optimism & Attention', rule: 'Best as accent/warning (use dark text)' }
		if (h >= 70 && h < 165) return { name: 'Fresh Green', vibe: 'Nature, Health & Growth', rule: 'Ideal for finance, health & success states' }
		if (h >= 165 && h < 195) return { name: 'Cyan & Teal', vibe: 'Clarity & Modernity', rule: 'Versatile for tech & data platforms' }
		if (h >= 195 && h < 255) return { name: 'Calm Blue', vibe: 'Trust, Dependability & Tech', rule: 'Globally preferred for corporate & SaaS' }
		if (h >= 255 && h < 315) return { name: 'Royal Purple', vibe: 'Luxury, Magic & Sophistication', rule: 'Exquisite for creative & premium products' }
		return { name: 'Vibrant Magenta/Pink', vibe: 'Playfulness & Youth', rule: 'Eye-catching for lifestyle & modern brands' }
	})

	const satThresholdInfo = computed(() => {
		const s = baseSat.value
		if (s <= 25) return { tag: 'Ideal for Backgrounds & Cards', desc: 'Subtle, gentle on eyes, prevents fatigue (Recommended: 5%-25%)', color: 'emerald' }
		if (s <= 65) return { tag: 'Ideal for Text & Secondary UI', desc: 'Balanced tone for icons, borders & secondary elements (25%-65%)', color: 'blue' }
		return { tag: 'Ideal for Buttons & Hero CTAs', desc: 'High punch & visibility! (Recommended: 70%-95% for primary actions)', color: 'amber' }
	})

	const lightThresholdInfo = computed(() => {
		const l = baseLight.value
		if (l >= 80) return { tag: 'Light Surface / Background', desc: 'Provides airy, clean background space (85%-98%)', color: 'sky' }
		if (l >= 40 && l <= 65) return { tag: 'Primary Action / Button Value', desc: 'Optimal contrast sweet spot for buttons & active pills (45%-60%)', color: 'emerald' }
		return { tag: 'High-Contrast Text / Dark Surface', desc: 'Ensures sharp readability meeting WCAG AA contrast standards (<25%)', color: 'purple' }
	})

	// Apply current interactive levers as a new palette
	function applyGeneratedPalette() {
		const name = `Custom Hue (${baseHue.value}°)`
		const newBg = hslToHex(baseHue.value, 18, 96)
		const newSurface = hslToHex(baseHue.value, 22, 90)
		const newSurfaceAlt = hslToHex(baseHue.value, 15, 98)
		const newText = hslToHex(baseHue.value, 55, 14)
		const newTextMuted = hslToHex(baseHue.value, 25, 42)
		const newPrimary = currentHueHex.value
		const newPrimaryText = getContrastTextColor(currentHueHex.value)
		const newAccent = hslToHex((baseHue.value + 150) % 360, 75, 50)
		const newAccentText = '#FFFFFF'
		const newBorder = hslToHex(baseHue.value, 18, 80)

		const newId = `p_hue_${Date.now()}`
		paletteStore.palettes.push({
			id: newId,
			name: name,
			theme: 'light',
			colors: [
				{ id: `c_${Date.now()}_1`, key: 'background', label: 'Background', hex: newBg },
				{ id: `c_${Date.now()}_2`, key: 'surface', label: 'Surface', hex: newSurface },
				{ id: `c_${Date.now()}_3`, key: 'surfaceAlt', label: 'Surface Alt', hex: newSurfaceAlt },
				{ id: `c_${Date.now()}_4`, key: 'text', label: 'Headline', hex: newText },
				{ id: `c_${Date.now()}_5`, key: 'textMuted', label: 'Paragraph', hex: newTextMuted },
				{ id: `c_${Date.now()}_6`, key: 'primary', label: 'Button', hex: newPrimary },
				{ id: `c_${Date.now()}_7`, key: 'primaryText', label: 'Button Text', hex: newPrimaryText },
				{ id: `c_${Date.now()}_8`, key: 'accent', label: 'Accent', hex: newAccent },
				{ id: `c_${Date.now()}_9`, key: 'accentText', label: 'Accent Text', hex: newAccentText },
				{ id: `c_${Date.now()}_10`, key: 'border', label: 'Border', hex: newBorder },
			],
			assignments: {},
		})
		paletteStore.setActivePalette(newId)
		toast.add({
			title: 'Palette Applied!',
			description: `Generated palette from Hue ${baseHue.value}° applied across the website.`,
			color: 'success',
		})
	}

	const terminologyTerms = [
		{
			title: 'Hue',
			badge: 'Base Color',
			desc: 'Hue refers to the parent color or pure wavelength (0° to 360°) without any white (tint) or black (shade) added.',
		},
		{
			title: 'Tint',
			badge: 'Hue + White',
			desc: 'Created by adding white. Ideal for light background tags, cards, and subtle hover states.',
		},
		{
			title: 'Shade',
			badge: 'Hue + Black',
			desc: 'Created by adding black. Ideal for high-contrast headlines, deep dark mode surfaces, and bold borders.',
		},
		{
			title: 'Tone',
			badge: 'Hue + Grey',
			desc: 'Created by adding grey (both white & black). Mutes vibrant colors into timeless, sophisticated neutrals.',
		},
		{
			title: 'Value (Lightness)',
			badge: 'Brightness',
			desc: 'The measurement of lightness (0% black to 100% white). Dictates contrast ratio and readability.',
		},
		{
			title: 'Saturation',
			badge: 'Color Purity',
			desc: 'The intensity and purity of the hue. Keep backgrounds < 25% and reserve > 70% for buttons.',
		},
	]

	const sectionHues = computed(() => [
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
			title: 'Illustration & Levers',
			items: [
				{ role: 'Stroke', hex: c.value.border },
				{ role: 'Main', hex: c.value.surface },
				{ role: 'Highlight', hex: c.value.accent },
				{ role: 'Secondary', hex: c.value.accent },
				{ role: 'Tertiary', hex: c.value.primary },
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
						backgroundColor: c.primary + '18',
						color: c.primary,
					}"
				>
					COLOR THEORY & PRACTICE
				</span>
				<h2
					class="text-3xl md:text-4xl font-extrabold tracking-tight"
					:style="{ color: c.text }"
				>
					Color Terminology
				</h2>
				<p
					class="text-sm md:text-base mt-2 leading-relaxed"
					:style="{ color: c.textMuted }"
				>
					Let’s learn the terminology of color. You can think of each of these as
					<strong>‘levers’</strong> that you pull to create different harmonious colors with clear UI rules & boundaries.
				</p>
			</div>

			<!-- Interactive Practice Sandbox / Levers Tool -->
			<div
				class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
				:style="{
					backgroundColor: c.surface,
					borderColor: c.border,
				}"
			>
				<div
					class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4"
					:style="{ borderColor: c.border }"
				>
					<div>
						<h3
							class="text-lg md:text-xl font-bold flex items-center gap-2"
							:style="{ color: c.text }"
						>
							<span>🎛️</span> Interactive Color Lever Sandbox
						</h3>
						<p
							class="text-xs mt-0.5"
							:style="{ color: c.textMuted }"
						>
							Click any swatch card below to copy hex code • Adjust sliders for live spectrum and design guidelines!
						</p>
					</div>

					<button
						type="button"
						class="px-4 py-2 rounded-xl text-xs font-bold transition-transform hover:scale-105 active:scale-95 shadow-sm cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
						:style="{
							backgroundColor: c.primary,
							color: c.primaryText,
						}"
						@click="applyGeneratedPalette"
					>
						<UIcon
							name="i-lucide-sparkles"
							class="w-3.5 h-3.5"
						/>
						Apply This Hue to Website
					</button>
				</div>

				<!-- Live Preview Swatches Row (Click to Copy!) -->
				<div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
					<!-- 1. Pure Hue Swatch -->
					<div
						class="rounded-2xl p-4 border text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs flex flex-col justify-between group relative select-none"
						:style="{
							backgroundColor: currentHueHex,
							borderColor: c.border,
							color: getContrastTextColor(currentHueHex),
						}"
						:title="`Click to copy ${currentHueHex}`"
						@click="handleCopyHex(currentHueHex, 'Pure Hue')"
					>
						<div>
							<div class="flex items-center justify-center gap-1">
								<span
									class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-2xs"
									:style="{
										backgroundColor: getContrastTextColor(currentHueHex) === '#FFFFFF' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.7)',
										borderColor: getContrastTextColor(currentHueHex) === '#FFFFFF' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
										color: getContrastTextColor(currentHueHex),
									}"
								>
									Pure Hue
								</span>
							</div>

							<div class="flex items-center justify-center gap-1.5 mt-2">
								<p class="text-base font-extrabold font-mono">
									{{ currentHueHex }}
								</p>
								<UIcon
									name="i-lucide-copy"
									class="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
								/>
							</div>
						</div>

						<p class="text-[11px] font-semibold mt-2 opacity-90">
							Base Color
						</p>
					</div>

					<!-- 2. Tint Swatch -->
					<div
						class="rounded-2xl p-4 border text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs flex flex-col justify-between group relative select-none"
						:style="{
							backgroundColor: calculatedTintHex,
							borderColor: c.border,
							color: getContrastTextColor(calculatedTintHex),
						}"
						:title="`Click to copy ${calculatedTintHex}`"
						@click="handleCopyHex(calculatedTintHex, 'Tint (+White)')"
					>
						<div>
							<div class="flex items-center justify-center gap-1">
								<span
									class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-2xs"
									:style="{
										backgroundColor: getContrastTextColor(calculatedTintHex) === '#FFFFFF' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.7)',
										borderColor: getContrastTextColor(calculatedTintHex) === '#FFFFFF' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
										color: getContrastTextColor(calculatedTintHex),
									}"
								>
									Tint (+White)
								</span>
							</div>

							<div class="flex items-center justify-center gap-1.5 mt-2">
								<p class="text-base font-extrabold font-mono">
									{{ calculatedTintHex }}
								</p>
								<UIcon
									name="i-lucide-copy"
									class="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
								/>
							</div>
						</div>

						<p class="text-[11px] font-semibold mt-2 opacity-90">
							Light & Soft Surface
						</p>
					</div>

					<!-- 3. Tone Swatch -->
					<div
						class="rounded-2xl p-4 border text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs flex flex-col justify-between group relative select-none"
						:style="{
							backgroundColor: calculatedToneHex,
							borderColor: c.border,
							color: getContrastTextColor(calculatedToneHex),
						}"
						:title="`Click to copy ${calculatedToneHex}`"
						@click="handleCopyHex(calculatedToneHex, 'Tone (+Grey)')"
					>
						<div>
							<div class="flex items-center justify-center gap-1">
								<span
									class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-2xs"
									:style="{
										backgroundColor: getContrastTextColor(calculatedToneHex) === '#FFFFFF' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.7)',
										borderColor: getContrastTextColor(calculatedToneHex) === '#FFFFFF' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
										color: getContrastTextColor(calculatedToneHex),
									}"
								>
									Tone (+Grey)
								</span>
							</div>

							<div class="flex items-center justify-center gap-1.5 mt-2">
								<p class="text-base font-extrabold font-mono">
									{{ calculatedToneHex }}
								</p>
								<UIcon
									name="i-lucide-copy"
									class="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
								/>
							</div>
						</div>

						<p class="text-[11px] font-semibold mt-2 opacity-90">
							Balanced & Muted
						</p>
					</div>

					<!-- 4. Shade Swatch -->
					<div
						class="rounded-2xl p-4 border text-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xs flex flex-col justify-between group relative select-none"
						:style="{
							backgroundColor: calculatedShadeHex,
							borderColor: c.border,
							color: getContrastTextColor(calculatedShadeHex),
						}"
						:title="`Click to copy ${calculatedShadeHex}`"
						@click="handleCopyHex(calculatedShadeHex, 'Shade (+Black)')"
					>
						<div>
							<div class="flex items-center justify-center gap-1">
								<span
									class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border shadow-2xs"
									:style="{
										backgroundColor: getContrastTextColor(calculatedShadeHex) === '#FFFFFF' ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.7)',
										borderColor: getContrastTextColor(calculatedShadeHex) === '#FFFFFF' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.1)',
										color: getContrastTextColor(calculatedShadeHex),
									}"
								>
									Shade (+Black)
								</span>
							</div>

							<div class="flex items-center justify-center gap-1.5 mt-2">
								<p class="text-base font-extrabold font-mono">
									{{ calculatedShadeHex }}
								</p>
								<UIcon
									name="i-lucide-copy"
									class="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity"
								/>
							</div>
						</div>

						<p class="text-[11px] font-semibold mt-2 opacity-90">
							Deep & Bold Text
						</p>
					</div>
				</div>

				<!-- Sliders Controls with Real Rainbow/Spectrum Gradients and Practical Rules -->
				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
					<!-- 1. Base Hue Slider -->
					<div
						class="p-4 rounded-2xl border space-y-2.5 shadow-2xs flex flex-col justify-between"
						:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
					>
						<div>
							<div
								class="flex justify-between items-center text-xs font-bold mb-1"
								:style="{ color: c.text }"
							>
								<span class="flex items-center gap-1.5">
									<span>🎨</span> Base Hue
								</span>
								<span class="font-mono px-2 py-0.5 rounded bg-black/10 font-bold">
									{{ baseHue }}°
								</span>
							</div>

							<!-- Realistic 360 Rainbow Gradient Track -->
							<input
								v-model.number="baseHue"
								type="range"
								min="0"
								max="360"
								class="spectrum-slider w-full h-3 rounded-full cursor-pointer appearance-none outline-none shadow-inner"
								:style="{
									background:
										'linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)',
								}"
							/>
						</div>

						<!-- Guidelines & Tips -->
						<div
							class="pt-1.5 border-t border-dashed text-[11px] space-y-1"
							:style="{ borderColor: c.border }"
						>
							<div class="flex items-center justify-between">
								<span
									class="font-bold"
									:style="{ color: c.text }"
								>
									{{ hueMoodInfo.name }}
								</span>
								<span
									class="text-[10px] font-semibold opacity-75"
									:style="{ color: c.textMuted }"
								>
									{{ hueMoodInfo.vibe }}
								</span>
							</div>
							<p
								class="text-[10px] leading-tight"
								:style="{ color: c.textMuted }"
							>
								💡 <strong>Rule:</strong> {{ hueMoodInfo.rule }}. Complementary:
								{{ (baseHue + 180) % 360 }}°.
							</p>
						</div>
					</div>

					<!-- 2. Saturation Slider -->
					<div
						class="p-4 rounded-2xl border space-y-2.5 shadow-2xs flex flex-col justify-between"
						:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
					>
						<div>
							<div
								class="flex justify-between items-center text-xs font-bold mb-1"
								:style="{ color: c.text }"
							>
								<span class="flex items-center gap-1.5">
									<span>💧</span> Saturation
								</span>
								<span class="font-mono px-2 py-0.5 rounded bg-black/10 font-bold">
									{{ baseSat }}%
								</span>
							</div>

							<!-- Realistic Saturation Spectrum Track -->
							<input
								v-model.number="baseSat"
								type="range"
								min="0"
								max="100"
								class="spectrum-slider w-full h-3 rounded-full cursor-pointer appearance-none outline-none shadow-inner"
								:style="{
									background: `linear-gradient(to right, hsl(${baseHue}, 0%, ${baseLight}%), hsl(${baseHue}, 100%, ${baseLight}%))`,
								}"
							/>
						</div>

						<!-- Guidelines & Tips -->
						<div
							class="pt-1.5 border-t border-dashed text-[11px] space-y-1"
							:style="{ borderColor: c.border }"
						>
							<span
								class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border shadow-2xs"
								:style="{
									backgroundColor: c.primary + '15',
									borderColor: c.primary + '30',
									color: c.primary,
								}"
							>
								{{ satThresholdInfo.tag }}
							</span>
							<p
								class="text-[10px] leading-tight"
								:style="{ color: c.textMuted }"
							>
								💡 <strong>Guideline:</strong> {{ satThresholdInfo.desc }}
							</p>
						</div>
					</div>

					<!-- 3. Value / Lightness Slider -->
					<div
						class="p-4 rounded-2xl border space-y-2.5 shadow-2xs flex flex-col justify-between"
						:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
					>
						<div>
							<div
								class="flex justify-between items-center text-xs font-bold mb-1"
								:style="{ color: c.text }"
							>
								<span class="flex items-center gap-1.5">
									<span>💡</span> Value (Lightness)
								</span>
								<span class="font-mono px-2 py-0.5 rounded bg-black/10 font-bold">
									{{ baseLight }}%
								</span>
							</div>

							<!-- Realistic Lightness Spectrum Track -->
							<input
								v-model.number="baseLight"
								type="range"
								min="10"
								max="90"
								class="spectrum-slider w-full h-3 rounded-full cursor-pointer appearance-none outline-none shadow-inner"
								:style="{
									background: `linear-gradient(to right, #000000 0%, hsl(${baseHue}, ${baseSat}%, 50%) 50%, #ffffff 100%)`,
								}"
							/>
						</div>

						<!-- Guidelines & Tips -->
						<div
							class="pt-1.5 border-t border-dashed text-[11px] space-y-1"
							:style="{ borderColor: c.border }"
						>
							<span
								class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border shadow-2xs"
								:style="{
									backgroundColor: c.accent + '15',
									borderColor: c.accent + '30',
									color: c.accent,
								}"
							>
								{{ lightThresholdInfo.tag }}
							</span>
							<p
								class="text-[10px] leading-tight"
								:style="{ color: c.textMuted }"
							>
								💡 <strong>Guideline:</strong> {{ lightThresholdInfo.desc }}
							</p>
						</div>
					</div>

					<!-- 4. Tint Lever (+White) -->
					<div
						class="p-4 rounded-2xl border space-y-2.5 shadow-2xs flex flex-col justify-between"
						:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
					>
						<div>
							<div
								class="flex justify-between items-center text-xs font-bold mb-1"
								:style="{ color: c.text }"
							>
								<span class="flex items-center gap-1.5">
									<span>⚪</span> Tint Lever (+White)
								</span>
								<span class="font-mono px-2 py-0.5 rounded bg-black/10 font-bold">
									{{ tintAmount }}%
								</span>
							</div>

							<!-- Realistic Tint Gradient Track -->
							<input
								v-model.number="tintAmount"
								type="range"
								min="0"
								max="100"
								class="spectrum-slider w-full h-3 rounded-full cursor-pointer appearance-none outline-none shadow-inner"
								:style="{
									background: `linear-gradient(to right, ${currentHueHex}, #ffffff)`,
								}"
							/>
						</div>

						<!-- Guidelines & Tips -->
						<div
							class="pt-1.5 border-t border-dashed text-[11px] space-y-1"
							:style="{ borderColor: c.border }"
						>
							<div class="flex items-center justify-between">
								<span
									class="font-bold text-[10px]"
									:style="{ color: c.text }"
								>
									Optimal Range: 20% - 50%
								</span>
								<span
									class="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/15 text-emerald-600 font-bold"
								>
									Soft Tag/Card
								</span>
							</div>
							<p
								class="text-[10px] leading-tight"
								:style="{ color: c.textMuted }"
							>
								💡 <strong>Best for:</strong> Badge backgrounds & hover states
								while keeping dark text sharp.
							</p>
						</div>
					</div>

					<!-- 5. Tone Lever (+Grey) -->
					<div
						class="p-4 rounded-2xl border space-y-2.5 shadow-2xs flex flex-col justify-between"
						:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
					>
						<div>
							<div
								class="flex justify-between items-center text-xs font-bold mb-1"
								:style="{ color: c.text }"
							>
								<span class="flex items-center gap-1.5">
									<span>🔘</span> Tone Lever (+Grey)
								</span>
								<span class="font-mono px-2 py-0.5 rounded bg-black/10 font-bold">
									{{ toneAmount }}%
								</span>
							</div>

							<!-- Realistic Tone Gradient Track -->
							<input
								v-model.number="toneAmount"
								type="range"
								min="0"
								max="100"
								class="spectrum-slider w-full h-3 rounded-full cursor-pointer appearance-none outline-none shadow-inner"
								:style="{
									background: `linear-gradient(to right, ${currentHueHex}, #78828c)`,
								}"
							/>
						</div>

						<!-- Guidelines & Tips -->
						<div
							class="pt-1.5 border-t border-dashed text-[11px] space-y-1"
							:style="{ borderColor: c.border }"
						>
							<div class="flex items-center justify-between">
								<span
									class="font-bold text-[10px]"
									:style="{ color: c.text }"
								>
									Optimal Range: 30% - 60%
								</span>
								<span
									class="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/15 text-purple-600 font-bold"
								>
									Neutral UI
								</span>
							</div>
							<p
								class="text-[10px] leading-tight"
								:style="{ color: c.textMuted }"
							>
								💡 <strong>Best for:</strong> Secondary text, subtle dividers &
								relaxed timeless UI elements.
							</p>
						</div>
					</div>

					<!-- 6. Shade Lever (+Black) -->
					<div
						class="p-4 rounded-2xl border space-y-2.5 shadow-2xs flex flex-col justify-between"
						:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
					>
						<div>
							<div
								class="flex justify-between items-center text-xs font-bold mb-1"
								:style="{ color: c.text }"
							>
								<span class="flex items-center gap-1.5">
									<span>⚫</span> Shade Lever (+Black)
								</span>
								<span class="font-mono px-2 py-0.5 rounded bg-black/10 font-bold">
									{{ shadeAmount }}%
								</span>
							</div>

							<!-- Realistic Shade Gradient Track -->
							<input
								v-model.number="shadeAmount"
								type="range"
								min="0"
								max="100"
								class="spectrum-slider w-full h-3 rounded-full cursor-pointer appearance-none outline-none shadow-inner"
								:style="{
									background: `linear-gradient(to right, ${currentHueHex}, #000000)`,
								}"
							/>
						</div>

						<!-- Guidelines & Tips -->
						<div
							class="pt-1.5 border-t border-dashed text-[11px] space-y-1"
							:style="{ borderColor: c.border }"
						>
							<div class="flex items-center justify-between">
								<span
									class="font-bold text-[10px]"
									:style="{ color: c.text }"
								>
									Optimal Range: 35% - 70%
								</span>
								<span
									class="text-[9px] px-1.5 py-0.2 rounded bg-rose-500/15 text-rose-600 font-bold"
								>
									High Contrast
								</span>
							</div>
							<p
								class="text-[10px] leading-tight"
								:style="{ color: c.textMuted }"
							>
								💡 <strong>Best for:</strong> Bold headlines, dark mode cards &
								strong structural strokes.
							</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Terminology Definitions Cards -->
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
				<div
					v-for="term in terminologyTerms"
					:key="term.title"
					class="rounded-2xl p-5 border shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div>
						<div class="flex items-center justify-between gap-2 mb-2.5">
							<h3
								class="font-extrabold text-base tracking-tight"
								:style="{ color: c.text }"
							>
								{{ term.title }}
							</h3>
							<span
								class="text-[10px] font-bold px-2 py-0.5 rounded-full"
								:style="{
									backgroundColor: c.primary + '18',
									color: c.primary,
								}"
							>
								{{ term.badge }}
							</span>
						</div>
						<p
							class="text-xs leading-relaxed"
							:style="{ color: c.textMuted }"
						>
							{{ term.desc }}
						</p>
					</div>
				</div>
			</div>

			<!-- Contextual Section Hues -->
			<SectionHues :categories="sectionHues" />
		</div>
	</section>
</template>

<style scoped>
	/* Custom styling for spectrum slider thumb to make it look clean & modern */
	.spectrum-slider::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: #ffffff;
		border: 2.5px solid #1f2937;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
		cursor: pointer;
		transition:
			transform 0.15s ease,
			box-shadow 0.15s ease;
	}

	.spectrum-slider::-webkit-slider-thumb:hover {
		transform: scale(1.2);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
	}

	.spectrum-slider::-moz-range-thumb {
		width: 18px;
		height: 18px;
		border-radius: 50%;
		background: #ffffff;
		border: 2.5px solid #1f2937;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
		cursor: pointer;
	}
</style>
