<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore, INITIAL_PALETTES, type Palette, type PaletteColor } from '~/stores/palette'
	import { useClipboard } from '@vueuse/core'

	const emit = defineEmits<{
		(e: 'close'): void
	}>()

	const paletteStore = usePaletteStore()
	const { copy } = useClipboard()
	const toast = useToast()

	const paletteFilter = ref<'all' | 'light' | 'dark'>('all')

	const editingPaletteId = ref<string | null>(null)
	const editingNameId = ref<string | null>(null)
	const nameInputValue = ref('')

	// Modal State for Add Palette
	const isAddModalOpen = ref(false)
	const newPaletteName = ref('')
	const newPaletteBg = ref('#FAF3E0')

	// Modal State for Add Color
	const isAddColorModalOpen = ref(false)
	const targetPaletteIdForColor = ref('')
	const newColorLabel = ref('')
	const newColorHex = ref('#6366F1')

	// Modal State for Export
	const isExportModalOpen = ref(false)
	const exportTab = ref<'css' | 'tailwind' | 'json'>('css')

	const isDefaultPalette = (id: string) => INITIAL_PALETTES.some((p) => p.id === id)

	const activePalette = computed(() => paletteStore.activePalette)

	const filteredPalettes = computed(() => {
		if (paletteFilter.value === 'all') return paletteStore.palettes
		return paletteStore.palettes.filter((p) => (p.theme || 'light') === paletteFilter.value)
	})

	const cssExport = computed(() => {
		const lines = activePalette.value.colors.map(
			(c) => `  --color-${c.key}: ${c.hex}; /* ${c.label} */`,
		)
		return `:root {\n${lines.join('\n')}\n}`
	})

	const tailwindExport = computed(() => {
		const obj: Record<string, string> = {}
		activePalette.value.colors.forEach((c) => {
			obj[c.key] = c.hex
		})
		return `// tailwind.config.js\nmodule.exports = {\n  theme: {\n    extend: {\n      colors: ${JSON.stringify(obj, null, 8)}\n    }\n  }\n}`
	})

	const jsonExport = computed(() => {
		return JSON.stringify(activePalette.value, null, 2)
	})

	async function copyExportSnippet(content: string, type: string) {
		await copy(content)
		toast.add({
			title: 'Snippet Copied!',
			description: `${type} snippet copied to clipboard.`,
			color: 'success',
		})
	}

	function toggleEditPalette(id: string) {
		editingPaletteId.value = editingPaletteId.value === id ? null : id
	}

	function startRenamePalette(palette: Palette) {
		editingNameId.value = palette.id
		nameInputValue.value = palette.name
	}

	function saveRenamePalette(paletteId: string) {
		if (nameInputValue.value.trim()) {
			paletteStore.updatePaletteName(paletteId, nameInputValue.value.trim())
		}
		editingNameId.value = null
	}

	function handleAddPalette() {
		paletteStore.addPalette(newPaletteName.value.trim() || 'Custom Palette', newPaletteBg.value)
		newPaletteName.value = ''
		newPaletteBg.value = '#FAF3E0'
		isAddModalOpen.value = false
		toast.add({
			title: 'Palette Added',
			description: 'New palette created successfully!',
			color: 'success',
		})
	}

	function openAddColorModal(paletteId: string) {
		targetPaletteIdForColor.value = paletteId
		newColorLabel.value = ''
		newColorHex.value = '#6366F1'
		isAddColorModalOpen.value = true
	}

	function handleAddColor() {
		if (!targetPaletteIdForColor.value) return
		paletteStore.addColor(
			targetPaletteIdForColor.value,
			newColorLabel.value.trim() || undefined,
			newColorHex.value,
		)
		isAddColorModalOpen.value = false
		toast.add({
			title: 'Color Added',
			description: 'New color role added to palette.',
			color: 'success',
		})
	}

	function handleRemoveColor(paletteId: string, colorId: string) {
		const success = paletteStore.removeColor(paletteId, colorId)
		if (!success) {
			toast.add({
				title: 'Minimum 3 Colors Required',
				description: 'A palette must contain at least 3 color roles.',
				color: 'warning',
			})
		} else {
			toast.add({
				title: 'Color Removed',
				description: 'Color role removed from palette.',
				color: 'neutral',
			})
		}
	}
</script>

<template>
	<aside
		class="w-64 md:w-72 shrink-0 bg-[#0D1117] border-r border-[#30363D] flex flex-col h-full overflow-hidden select-none"
	>
		<!-- Header -->
		<div class="px-4 py-3.5 border-b border-[#30363D] flex items-center justify-between">
			<div>
				<h2 class="text-sm font-semibold text-white flex items-center gap-2">
					<span class="text-lg">🎨</span> Color Palettes
				</h2>
				<p class="text-[11px] text-white/40 mt-0.5">
					Curated light & dark palettes
				</p>
			</div>
			<div class="flex items-center gap-1">
				<UTooltip text="Export Palette (CSS/Tailwind/JSON)">
					<UButton
						variant="ghost"
						color="neutral"
						size="xs"
						icon="i-lucide-download"
						@click="isExportModalOpen = true"
					/>
				</UTooltip>
				<UTooltip text="Reset to default palettes">
					<UButton
						variant="ghost"
						color="neutral"
						size="xs"
						icon="i-lucide-rotate-ccw"
						@click="paletteStore.resetToDefaults"
					/>
				</UTooltip>
				<UTooltip text="Hide sidebar">
					<UButton
						variant="ghost"
						color="neutral"
						size="xs"
						icon="i-lucide-panel-left-close"
						@click="emit('close')"
					/>
				</UTooltip>
			</div>
		</div>

		<!-- Filter Tabs (All / Light / Dark) -->
		<div class="px-3 pt-2.5 pb-1 flex gap-1 border-b border-[#30363D]/60 bg-black/20">
			<button
				v-for="filter in [
					{ key: 'all', label: 'All' },
					{ key: 'light', label: '☀️ Light' },
					{ key: 'dark', label: '🌙 Dark' },
				]"
				:key="filter.key"
				type="button"
				class="flex-1 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer text-center"
				:class="[
					paletteFilter === filter.key
						? 'bg-white/20 text-white shadow-xs'
						: 'text-white/40 hover:text-white/70',
				]"
				@click="paletteFilter = filter.key as any"
			>
				{{ filter.label }}
			</button>
		</div>

		<!-- Palette List -->
		<div class="flex-1 overflow-y-auto px-3 py-3 space-y-2 custom-scrollbar">
			<div
				v-for="palette in filteredPalettes"
				:key="palette.id"
				class="group rounded-xl overflow-hidden transition-all duration-200 border"
				:class="[
					palette.id === paletteStore.activePaletteId
						? 'bg-white/10 border-white/25 ring-1 ring-white/20'
						: 'bg-white/[0.02] border-white/5 hover:bg-white/[0.06] hover:border-white/15',
				]"
			>
				<!-- Main Palette Item Header / Preview -->
				<div
					class="px-3 py-2.5 flex items-center gap-2.5 cursor-pointer"
					@click="paletteStore.setActivePalette(palette.id)"
				>
					<!-- Mini Swatches Preview -->
					<div class="flex -space-x-1.5 shrink-0">
						<div
							v-for="(color, idx) in palette.colors.slice(0, 5)"
							:key="color.id"
							class="w-4 h-4 rounded-full border border-black/40 shadow-sm"
							:style="{
								backgroundColor: color.hex,
								zIndex: 10 - idx,
							}"
						/>
					</div>

					<div class="flex-1 min-w-0">
						<div class="flex items-center gap-1.5">
							<span class="text-xs font-medium text-white/90 truncate">
								{{ palette.name }}
							</span>
							<span
								class="text-[9px] px-1 py-0.2 rounded bg-white/10 text-white/50 font-mono"
							>
								{{ palette.colors.length }}
							</span>
						</div>
					</div>

					<!-- Actions -->
					<div
						class="flex items-center gap-0.5 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity"
					>
						<UButton
							variant="ghost"
							color="neutral"
							size="xs"
							icon="i-lucide-pencil"
							:title="'Edit palette'"
							@click.stop="toggleEditPalette(palette.id)"
						/>
						<UButton
							variant="ghost"
							color="neutral"
							size="xs"
							icon="i-lucide-copy"
							:title="'Duplicate palette'"
							@click.stop="paletteStore.duplicatePalette(palette.id)"
						/>
						<UButton
							v-if="!isDefaultPalette(palette.id)"
							variant="ghost"
							color="error"
							size="xs"
							icon="i-lucide-trash-2"
							:title="'Delete palette'"
							@click.stop="paletteStore.removePalette(palette.id)"
						/>
					</div>
				</div>

				<!-- Expanded Color & Name Editor -->
				<div
					v-if="editingPaletteId === palette.id"
					class="px-3 pb-3 pt-2 border-t border-white/10 space-y-2.5 bg-black/20"
				>
					<!-- Palette Name Edit -->
					<div class="flex items-center justify-between gap-1.5">
						<div
							v-if="editingNameId === palette.id"
							class="flex items-center gap-1 flex-1"
						>
							<input
								v-model="nameInputValue"
								type="text"
								class="h-6 text-xs bg-white/10 border border-white/20 rounded px-2 text-white outline-none flex-1"
								@keydown.enter="saveRenamePalette(palette.id)"
							/>
							<UButton
								size="xs"
								color="success"
								variant="ghost"
								icon="i-lucide-check"
								@click="saveRenamePalette(palette.id)"
							/>
							<UButton
								size="xs"
								color="error"
								variant="ghost"
								icon="i-lucide-x"
								@click="editingNameId = null"
							/>
						</div>
						<div
							v-else
							class="flex items-center justify-between w-full"
						>
							<span
								class="text-[11px] font-semibold text-white/70 flex items-center gap-1 cursor-pointer hover:text-white"
								@click="startRenamePalette(palette)"
							>
								{{ palette.name }}
								<UIcon
									name="i-lucide-pencil"
									class="w-2.5 h-2.5 opacity-60"
								/>
							</span>
							<span class="text-[10px] text-white/40">
								{{ palette.colors.length }} colors (min 3)
							</span>
						</div>
					</div>

					<!-- Swatches List -->
					<div class="space-y-1.5 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
						<div
							v-for="color in palette.colors"
							:key="color.id"
							class="flex items-center gap-1.5 py-0.5 text-xs text-white/80 group/row"
						>
							<!-- Color Picker Trigger -->
							<label
								class="relative w-6 h-6 rounded-md border border-white/20 shrink-0 cursor-pointer shadow-sm overflow-hidden"
								:style="{ backgroundColor: color.hex }"
							>
								<input
									type="color"
									:value="color.hex"
									class="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
									@input="
										(e) =>
											paletteStore.updateColorHex(
												palette.id,
												color.id,
												(e.target as HTMLInputElement).value,
											)
									"
								/>
							</label>

							<!-- Label -->
							<input
								:value="color.label"
								class="bg-transparent border-0 text-[11px] text-white/70 w-16 truncate outline-none focus:bg-white/10 rounded px-1"
								@change="
									(e) =>
										paletteStore.updateColorLabel(
											palette.id,
											color.id,
											(e.target as HTMLInputElement).value,
										)
								"
							/>

							<!-- Hex input -->
							<input
								:value="color.hex"
								class="h-5 text-[11px] font-mono bg-white/5 border border-white/10 rounded px-1.5 text-white/90 w-18 text-center outline-none focus:border-white/30"
								@change="
									(e) =>
										paletteStore.updateColorHex(
											palette.id,
											color.id,
											(e.target as HTMLInputElement).value,
										)
								"
							/>

							<!-- Delete Color (Min 3 Protection) -->
							<button
								v-if="palette.colors.length > 3"
								type="button"
								class="p-0.5 text-red-400/50 hover:text-red-400 opacity-0 group-hover/row:opacity-100 transition-opacity ml-auto cursor-pointer"
								title="Remove color"
								@click="handleRemoveColor(palette.id, color.id)"
							>
								<UIcon
									name="i-lucide-trash"
									class="w-3 h-3"
								/>
							</button>
						</div>
					</div>

					<!-- Add Color Button (No upper limit!) -->
					<button
						type="button"
						class="w-full py-1.5 px-2 rounded-lg border border-dashed border-white/20 text-white/60 hover:text-white hover:border-white/40 hover:bg-white/5 transition-all text-[11px] flex items-center justify-center gap-1.5 cursor-pointer"
						@click="openAddColorModal(palette.id)"
					>
						<UIcon
							name="i-lucide-plus"
							class="w-3 h-3"
						/>
						Add Color Role
					</button>
				</div>
			</div>
		</div>

		<!-- Footer: Add Palette Button -->
		<div class="px-3 py-3 border-t border-[#30363D]">
			<button
				type="button"
				class="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-dashed border-white/25 text-white/70 hover:text-white hover:border-white/50 hover:bg-white/5 transition-all text-xs font-medium cursor-pointer"
				@click="isAddModalOpen = true"
			>
				<UIcon
					name="i-lucide-plus"
					class="w-4 h-4"
				/>
				Create New Palette
			</button>
		</div>

		<!-- Modal: Create New Palette -->
		<UModal
			v-model:open="isAddModalOpen"
			title="Create New Palette"
			description="Create a custom color palette. You can add as many colors as you want!"
		>
			<template #body>
				<div class="space-y-4 py-1">
					<div>
						<label class="text-xs text-neutral-300 mb-1.5 block">Palette Name</label>
						<UInput
							v-model="newPaletteName"
							placeholder="e.g. Neon Cyberpunk, Pastel Dream"
							class="w-full"
						/>
					</div>

					<div>
						<label class="text-xs text-neutral-300 mb-1.5 block">Background Color</label>
						<div class="flex items-center gap-2">
							<input
								v-model="newPaletteBg"
								type="color"
								class="w-9 h-9 rounded cursor-pointer border border-neutral-700 bg-transparent p-0"
							/>
							<UInput
								v-model="newPaletteBg"
								class="flex-1 font-mono uppercase"
							/>
						</div>
					</div>
				</div>
			</template>

			<template #footer>
				<div class="flex justify-end gap-2 w-full">
					<UButton
						variant="ghost"
						color="neutral"
						@click="isAddModalOpen = false"
					>
						Cancel
					</UButton>
					<UButton
						color="primary"
						@click="handleAddPalette"
					>
						Create Palette
					</UButton>
				</div>
			</template>
		</UModal>

		<!-- Modal: Add Color Role -->
		<UModal
			v-model:open="isAddColorModalOpen"
			title="Add Color Role"
			description="Add a new custom color to this palette. Minimum 3 colors, no maximum limit."
		>
			<template #body>
				<div class="space-y-4 py-1">
					<div>
						<label class="text-xs text-neutral-300 mb-1.5 block">Color Label</label>
						<UInput
							v-model="newColorLabel"
							placeholder="e.g. Highlight, Secondary Border, Brand Accent"
							class="w-full"
						/>
					</div>

					<div>
						<label class="text-xs text-neutral-300 mb-1.5 block">Color Hex</label>
						<div class="flex items-center gap-2">
							<input
								v-model="newColorHex"
								type="color"
								class="w-9 h-9 rounded cursor-pointer border border-neutral-700 bg-transparent p-0"
							/>
							<UInput
								v-model="newColorHex"
								class="flex-1 font-mono uppercase"
							/>
						</div>
					</div>
				</div>
			</template>

			<template #footer>
				<div class="flex justify-end gap-2 w-full">
					<UButton
						variant="ghost"
						color="neutral"
						@click="isAddColorModalOpen = false"
					>
						Cancel
					</UButton>
					<UButton
						color="primary"
						@click="handleAddColor"
					>
						Add Color
					</UButton>
				</div>
			</template>
		</UModal>

		<!-- Modal: Export Palette -->
		<UModal
			v-model:open="isExportModalOpen"
			title="Export Palette"
			description="Export current active palette into CSS variables, Tailwind tokens, or JSON format."
		>
			<template #body>
				<div class="space-y-3 py-1">
					<div class="flex gap-2">
						<button
							type="button"
							class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
							:class="[
								exportTab === 'css'
									? 'bg-blue-600 text-white'
									: 'bg-neutral-800 text-neutral-400 hover:text-white',
							]"
							@click="exportTab = 'css'"
						>
							CSS Variables
						</button>
						<button
							type="button"
							class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
							:class="[
								exportTab === 'tailwind'
									? 'bg-blue-600 text-white'
									: 'bg-neutral-800 text-neutral-400 hover:text-white',
							]"
							@click="exportTab = 'tailwind'"
						>
							Tailwind Config
						</button>
						<button
							type="button"
							class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
							:class="[
								exportTab === 'json'
									? 'bg-blue-600 text-white'
									: 'bg-neutral-800 text-neutral-400 hover:text-white',
							]"
							@click="exportTab = 'json'"
						>
							JSON Data
						</button>
					</div>

					<div class="relative">
						<pre
							class="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs font-mono overflow-x-auto max-h-60 custom-scrollbar"
						><code>{{ exportTab === 'css' ? cssExport : exportTab === 'tailwind' ? tailwindExport : jsonExport }}</code></pre>
					</div>
				</div>
			</template>

			<template #footer>
				<div class="flex justify-between items-center w-full">
					<span class="text-xs text-neutral-400">
						Palette: {{ activePalette.name }} ({{ activePalette.colors.length }} colors)
					</span>
					<div class="flex gap-2">
						<UButton
							variant="ghost"
							color="neutral"
							@click="isExportModalOpen = false"
						>
							Close
						</UButton>
						<UButton
							color="primary"
							icon="i-lucide-copy"
							@click="
								copyExportSnippet(
									exportTab === 'css'
										? cssExport
										: exportTab === 'tailwind'
											? tailwindExport
											: jsonExport,
									exportTab.toUpperCase(),
								)
							"
						>
							Copy Code
						</UButton>
					</div>
				</div>
			</template>
		</UModal>
	</aside>
</template>
