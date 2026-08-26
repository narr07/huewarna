<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { useClipboard } from '@vueuse/core'

	interface HueItem {
		role: string
		roleKey?: string
		hex: string
	}

	interface HueCategory {
		title: string
		items: HueItem[]
	}

	const props = withDefaults(
		defineProps<{
			title?: string
			subtitle?: string
			categories?: HueCategory[]
			showReset?: boolean
		}>(),
		{
			title: 'This section\'s hues',
			subtitle: 'Click "Swap" to pick from palette swatches • Click color circle for custom picker • Click hex to copy',
			showReset: true,
		},
	)

	const paletteStore = usePaletteStore()
	const { copy } = useClipboard()
	const toast = useToast()

	const copiedHex = ref<string | null>(null)
	const activePickerRole = ref<string | null>(null)

	const c = computed(() => paletteStore.resolvedColors)
	const swatches = computed(() => paletteStore.activePaletteSwatches)

	// Map role names to palette keys
	const roleKeyMap: Record<string, string> = {
		'Background': 'background',
		'Headline': 'text',
		'Paragraph': 'textMuted',
		'Button': 'primary',
		'Button text': 'primaryText',
		'Stroke': 'border',
		'Main': 'surface',
		'Highlight': 'accent',
		'Secondary': 'accent',
		'Tertiary': 'primary',
		'Card background': 'surface',
		'Card headline': 'text',
		'Card paragraph': 'textMuted',
		'Card tag background': 'surfaceAlt',
		'Card tag text': 'primary',
		'Card highlight': 'accent',
		'Form background': 'surface',
		'Form input': 'surfaceAlt',
		'Label & placeholder': 'textMuted',
		'Form button': 'primary',
		'Form button text': 'primaryText',
		'Link': 'primary',
	}

	function getRoleKey(item: HueItem): string {
		return item.roleKey || roleKeyMap[item.role] || item.role.toLowerCase().replace(/\s+/g, '')
	}

	function selectPaletteColor(item: HueItem, targetHex: string) {
		const key = getRoleKey(item)
		paletteStore.assignRoleColor(key, targetHex)
		activePickerRole.value = null
		toast.add({
			title: 'Color Swapped!',
			description: `${item.role} assigned to ${targetHex}`,
			color: 'success',
		})
	}

	function handleNativeColorInput(item: HueItem, newHex: string) {
		const key = getRoleKey(item)
		paletteStore.assignRoleColor(key, newHex)
	}

	function handleResetAssignments() {
		paletteStore.resetRoleAssignments()
		activePickerRole.value = null
		toast.add({
			title: 'Assignments Reset',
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
	<div class="space-y-6 my-8">
		<!-- Header -->
		<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
			<div>
				<h3
					class="text-xl md:text-2xl font-extrabold tracking-tight"
					:style="{ color: c.text }"
				>
					{{ title }}
				</h3>
				<p
					class="text-xs md:text-sm mt-0.5"
					:style="{ color: c.textMuted }"
				>
					{{ subtitle }}
				</p>
			</div>

			<div class="flex items-center gap-2">
				<button
					v-if="showReset"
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
					Reset Roles
				</button>
			</div>
		</div>

		<!-- Categories -->
		<div
			v-for="(cat, idx) in categories"
			:key="idx"
			class="space-y-3"
		>
			<h4
				v-if="cat.title"
				class="text-xs md:text-sm font-bold tracking-tight"
				:style="{ color: c.text }"
			>
				{{ cat.title }}
			</h4>

			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
				<div
					v-for="item in cat.items"
					:key="item.role"
					class="relative flex flex-col justify-between px-3.5 py-3 rounded-xl border-2 transition-all duration-200 hover:shadow-md group"
					:style="{
						backgroundColor: c.background,
						borderColor: c.text,
					}"
				>
					<div class="flex items-center justify-between gap-2">
						<!-- Left: Color Swatch Circle with native Color Picker trigger -->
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

						<!-- Right: Actions (Palette Swapper & Hex Copy) -->
						<div class="flex items-center gap-1.5 shrink-0">
							<!-- Choose from Palette button -->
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

							<!-- Hex Code (Click to Copy) -->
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

					<!-- Expandable Palette Swatch Selector (Contains ALL Palette Colors!) -->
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
</template>
