<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { useClipboard } from '@vueuse/core'

	interface HueItem {
		role: string
		roleKey: string
		hex: string
	}

	interface HueCategory {
		id: string
		title: string
		items: HueItem[]
	}

	const paletteStore = usePaletteStore()
	const { copy } = useClipboard()
	const toast = useToast()

	const copiedHex = ref<string | null>(null)
	const activePickerRole = ref<string | null>(null)

	const c = computed(() => paletteStore.resolvedColors)
	const activePalette = computed(() => paletteStore.activePalette)
	const swatches = computed(() => paletteStore.activePaletteSwatches)

	const hueSections = computed<HueCategory[]>(() => {
		const res: HueCategory[] = [
			{
				id: 'elements',
				title: 'Elements',
				items: [
					{ role: 'Background', roleKey: 'background', hex: c.value.background },
					{ role: 'Headline', roleKey: 'text', hex: c.value.text },
					{ role: 'Paragraph', roleKey: 'textMuted', hex: c.value.textMuted },
					{ role: 'Button', roleKey: 'primary', hex: c.value.primary },
					{ role: 'Button text', roleKey: 'primaryText', hex: c.value.primaryText },
				],
			},
			{
				id: 'cards',
				title: 'Cards & Containers',
				items: [
					{ role: 'Card background', roleKey: 'surface', hex: c.value.surface },
					{ role: 'Card headline', roleKey: 'text', hex: c.value.text },
					{ role: 'Card paragraph', roleKey: 'textMuted', hex: c.value.textMuted },
					{ role: 'Card tag background', roleKey: 'surfaceAlt', hex: c.value.surfaceAlt },
					{ role: 'Card tag text', roleKey: 'primary', hex: c.value.primary },
					{ role: 'Card highlight', roleKey: 'accent', hex: c.value.accent },
				],
			},
			{
				id: 'illustration',
				title: 'Illustration',
				items: [
					{ role: 'Stroke', roleKey: 'border', hex: c.value.border },
					{ role: 'Main', roleKey: 'surface', hex: c.value.surface },
					{ role: 'Highlight', roleKey: 'accent', hex: c.value.accent },
					{ role: 'Secondary', roleKey: 'accent', hex: c.value.accent },
					{ role: 'Tertiary', roleKey: 'primary', hex: c.value.primary },
				],
			},
			{
				id: 'form',
				title: 'Newsletter & Forms',
				items: [
					{ role: 'Form background', roleKey: 'surface', hex: c.value.surface },
					{ role: 'Form input', roleKey: 'surfaceAlt', hex: c.value.surfaceAlt },
					{ role: 'Label & placeholder', roleKey: 'textMuted', hex: c.value.textMuted },
					{ role: 'Form button', roleKey: 'primary', hex: c.value.primary },
					{ role: 'Form button text', roleKey: 'primaryText', hex: c.value.primaryText },
				],
			},
		]

		// Custom Colors if any
		const customColors = swatches.value.filter((item) =>
			item.key.startsWith('custom_'),
		)
		if (customColors.length > 0) {
			res.push({
				id: 'custom',
				title: 'Custom Palette Colors',
				items: customColors.map((cc) => ({
					role: cc.label,
					roleKey: cc.key,
					hex: cc.hex,
				})),
			})
		}

		return res
	})

	function selectPaletteColor(item: HueItem, targetHex: string) {
		paletteStore.assignRoleColor(item.roleKey, targetHex)
		activePickerRole.value = null
		toast.add({
			title: 'Color Swapped!',
			description: `${item.role} changed to ${targetHex}`,
			color: 'success',
		})
	}

	function handleNativeColorInput(item: HueItem, newHex: string) {
		paletteStore.assignRoleColor(item.roleKey, newHex)
	}

	function handleResetAssignments() {
		paletteStore.resetRoleAssignments()
		activePickerRole.value = null
		toast.add({
			title: 'Roles Reset',
			description: 'Restored original palette color mappings.',
			color: 'neutral',
		})
	}

	async function handleCopyHex(hex: string, role: string) {
		await copy(hex)
		copiedHex.value = hex
		toast.add({
			title: 'Copied!',
			description: `${role} (${hex}) copied to clipboard.`,
			color: 'success',
		})
		setTimeout(() => {
			if (copiedHex.value === hex) {
				copiedHex.value = null
			}
		}, 1500)
	}
</script>

<template>
	<section
		class="px-6 py-10 md:px-12 md:py-14 transition-colors"
		:style="{ backgroundColor: c.background }"
	>
		<div class="max-w-5xl mx-auto space-y-8">
			<!-- Header -->
			<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
				<div>
					<h2
						class="text-2xl md:text-3xl font-extrabold tracking-tight"
						:style="{ color: c.text }"
					>
						This section's hues
					</h2>
					<p
						class="text-sm mt-1"
						:style="{ color: c.textMuted }"
					>
						Click "Swap" to swap with any palette color • Click circle to pick custom • Click hex to copy
					</p>
				</div>

				<div class="flex items-center gap-2 self-start sm:self-auto">
					<UBadge
						variant="outline"
						size="sm"
						class="font-semibold"
						:style="{
							borderColor: c.border,
							color: c.textMuted,
						}"
					>
						{{ activePalette.name }} ({{ swatches.length }} Swatches)
					</UBadge>

					<button
						type="button"
						class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all hover:bg-black/5 cursor-pointer flex items-center gap-1"
						:style="{
							borderColor: c.border,
							color: c.textMuted,
						}"
						title="Restore original palette role assignments"
						@click="handleResetAssignments"
					>
						<UIcon
							name="i-lucide-rotate-ccw"
							class="w-3 h-3"
						/>
						Reset
					</button>
				</div>
			</div>

			<!-- Categories -->
			<div
				v-for="section in hueSections"
				:key="section.id"
				class="space-y-3.5"
			>
				<h3
					class="text-sm md:text-base font-bold tracking-tight"
					:style="{ color: c.text }"
				>
					{{ section.title }}
				</h3>

				<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
					<div
						v-for="item in section.items"
						:key="item.role"
						class="relative flex flex-col justify-between px-3.5 py-3 rounded-xl border-2 transition-all duration-200 hover:shadow-md group"
						:style="{
							backgroundColor: c.background,
							borderColor: c.text,
						}"
					>
						<div class="flex items-center justify-between gap-2">
							<!-- Left: Circle Swatch + Native Color Picker Trigger -->
							<div class="flex items-center gap-3 min-w-0 pr-1">
								<label
									class="relative w-6 h-6 rounded-full border-2 shrink-0 shadow-xs transition-transform hover:scale-110 flex items-center justify-center cursor-pointer overflow-hidden"
									:style="{
										backgroundColor: item.hex,
										borderColor: c.text,
									}"
									:title="`Click to pick custom color for ${item.role}`"
								>
									<input
										type="color"
										:value="item.hex"
										class="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
										@input="
											(e) =>
												handleNativeColorInput(
													item,
													(e.target as HTMLInputElement).value,
												)
										"
									/>
								</label>

								<span
									class="text-xs md:text-sm font-bold truncate select-none"
									:style="{ color: c.text }"
								>
									{{ item.role }}
								</span>
							</div>

							<!-- Right: Actions (Palette Swap & Hex Copy) -->
							<div class="flex items-center gap-1.5 shrink-0">
								<!-- Swap button -->
								<button
									type="button"
									class="px-2 py-1 rounded-md text-[11px] font-semibold border transition-all cursor-pointer flex items-center gap-1"
									:style="{
										borderColor: c.border,
										color: c.text,
										backgroundColor:
											activePickerRole === item.role
												? c.primary + '20'
												: c.surfaceAlt,
									}"
									:title="`Choose color from palette for ${item.role}`"
									@click="
										activePickerRole =
											activePickerRole === item.role ? null : item.role
									"
								>
									<UIcon
										name="i-lucide-palette"
										class="w-3.5 h-3.5"
									/>
									<span class="text-[10px] font-bold">Swap</span>
								</button>

								<!-- Hex code -->
								<button
									type="button"
									class="font-mono text-xs font-bold px-1.5 py-0.5 rounded transition-colors hover:bg-black/5 flex items-center gap-1 cursor-pointer"
									:style="{ color: c.text }"
									:title="`Click to copy ${item.hex}`"
									@click="handleCopyHex(item.hex, item.role)"
								>
									<span>{{ item.hex.toLowerCase() }}</span>
									<UIcon
										:name="copiedHex === item.hex ? 'i-lucide-check' : 'i-lucide-copy'"
										class="w-3 h-3 opacity-60 group-hover:opacity-100"
									/>
								</button>
							</div>
						</div>

						<!-- Palette Swatches Dropdown (ALWAYS HAS ALL PALETTE SWATCHES!) -->
						<div
							v-if="activePickerRole === item.role"
							class="mt-2.5 pt-2.5 border-t border-dashed space-y-2"
							:style="{ borderColor: c.border }"
						>
							<div class="flex items-center justify-between">
								<p
									class="text-[10px] font-semibold"
									:style="{ color: c.textMuted }"
								>
									Swap with palette swatch:
								</p>
								<span
									class="text-[9px] font-mono"
									:style="{ color: c.textMuted }"
								>
									{{ swatches.length }} available
								</span>
							</div>

							<div class="flex flex-wrap gap-2">
								<button
									v-for="swatch in swatches"
									:key="swatch.id"
									type="button"
									class="w-6 h-6 rounded-full border-2 transition-transform hover:scale-125 cursor-pointer shadow-xs relative flex items-center justify-center"
									:style="{
										backgroundColor: swatch.hex,
										borderColor:
											swatch.hex.toUpperCase() === item.hex.toUpperCase()
												? c.primary
												: c.text + '50',
									}"
									:title="`${swatch.label} (${swatch.hex})`"
									@click="selectPaletteColor(item, swatch.hex)"
								>
									<UIcon
										v-if="swatch.hex.toUpperCase() === item.hex.toUpperCase()"
										name="i-lucide-check"
										class="w-3 h-3 text-white drop-shadow-xs"
									/>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>
