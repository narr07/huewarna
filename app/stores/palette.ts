import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useStorage } from '@vueuse/core'

export interface PaletteColor {
	id: string
	key: string
	label: string
	hex: string
}

export interface Palette {
	id: string
	name: string
	theme?: 'light' | 'dark'
	colors: PaletteColor[]
	assignments?: Record<string, string>
}

export interface ResolvedColors {
	background: string
	surface: string
	surfaceAlt: string
	text: string
	textMuted: string
	primary: string
	primaryText: string
	accent: string
	accentText: string
	border: string
	[key: string]: string
}

export const INITIAL_PALETTES: Palette[] = [
	{
		id: 'p1',
		name: 'Calm Morning',
		theme: 'light',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#FAF3E0' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#E6DDC4' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#FFF8E7' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#2C3E50' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#637282' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#E67E22' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#FFFFFF' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#27AE60' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#D4C5A9' },
		],
		assignments: {},
	},
	{
		id: 'p2',
		name: 'Ocean Breeze',
		theme: 'dark',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#1B2A4A' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#24375E' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#2D4373' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#FFFFFF' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#A8BED9' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#F4A261' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#1B2A4A' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#2A9D8F' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#3B558C' },
		],
		assignments: {},
	},
	{
		id: 'p3',
		name: 'Berry Bliss',
		theme: 'dark',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#231330' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#351C4A' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#44245F' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#FFFFFF' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#CDB4DB' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#FF6584' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#231330' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#FDCB6E' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#231330' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#58307A' },
		],
		assignments: {},
	},
	{
		id: 'p4',
		name: 'Forest Walk',
		theme: 'dark',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#132820' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#1D3B30' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#274E40' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#FFFFFF' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#A3D9C9' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#E9C46A' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#132820' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#F4A261' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#316352' },
		],
		assignments: {},
	},
	{
		id: 'p5',
		name: 'Sunset Glow',
		theme: 'light',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#FFF5EB' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#FFE8D6' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#FFF0E3' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#3B2418' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#7C6254' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#E76F51' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#FFFFFF' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#2A9D8F' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#ECC4A8' },
		],
		assignments: {},
	},
	{
		id: 'p6',
		name: 'Minimal Gray',
		theme: 'light',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#F8F9FA' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#E9ECEF' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#F1F3F5' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#212529' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#6C757D' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#343A40' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#FFFFFF' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#0D6EFD' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#CED4DA' },
		],
		assignments: {},
	},
	{
		id: 'p7',
		name: 'Lavender Dream',
		theme: 'light',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#F7F4FA' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#EDE7F6' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#F3EDFC' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#2A1845' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#6B5787' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#7E57C2' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#FFFFFF' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#FF7043' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#D1C4E9' },
		],
		assignments: {},
	},
	{
		id: 'p8',
		name: 'Midnight Spark',
		theme: 'dark',
		colors: [
			{ id: 'c1', key: 'background', label: 'Background', hex: '#0D1117' },
			{ id: 'c2', key: 'surface', label: 'Surface', hex: '#161B22' },
			{ id: 'c3', key: 'surfaceAlt', label: 'Surface Alt', hex: '#21262D' },
			{ id: 'c4', key: 'text', label: 'Headline & Text', hex: '#F0F6FC' },
			{ id: 'c5', key: 'textMuted', label: 'Paragraph & Muted', hex: '#8B949E' },
			{ id: 'c6', key: 'primary', label: 'Button & Primary', hex: '#58A6FF' },
			{ id: 'c7', key: 'primaryText', label: 'Button Text', hex: '#0D1117' },
			{ id: 'c8', key: 'accent', label: 'Accent & Highlight', hex: '#F78166' },
			{ id: 'c9', key: 'accentText', label: 'Accent Text', hex: '#0D1117' },
			{ id: 'c10', key: 'border', label: 'Border & Stroke', hex: '#30363D' },
		],
		assignments: {},
	},
]

export const usePaletteStore = defineStore('palette', () => {
	// Persisted state using VueUse useStorage
	const palettes = useStorage<Palette[]>('happy-hues-nuxt-palettes-v2', INITIAL_PALETTES)
	const activePaletteId = useStorage<string>('happy-hues-nuxt-active-id-v2', 'p1')

	// Active palette object
	const rawActivePalette = computed<Palette>(() => {
		const found = palettes.value.find((p) => p.id === activePaletteId.value)
		return found || palettes.value[0] || INITIAL_PALETTES[0]
	})

	const activePalette = computed<Palette>(() => {
		return rawActivePalette.value
	})

	// Base pool of colors for the active palette (clean list of unique swatches)
	const activePaletteSwatches = computed<PaletteColor[]>(() => {
		return rawActivePalette.value.colors || []
	})

	// Helper to resolve color roles safely
	const resolvedColors = computed<ResolvedColors>(() => {
		const p = rawActivePalette.value
		const assignments = p.assignments || {}
		const map: Record<string, string> = {}
		
		p.colors.forEach((c, idx) => {
			map[c.key] = c.hex
			map[`color_${idx}`] = c.hex
		})

		const c0 = p.colors[0]?.hex || '#FAF3E0'
		const c1 = p.colors[1]?.hex || '#E6DDC4'
		const c2 = p.colors[2]?.hex || '#2C3E50'
		const c3 = p.colors[3]?.hex || '#7F8C8D'
		const c4 = p.colors[4]?.hex || '#E67E22'
		const c5 = p.colors[5]?.hex || '#FFFFFF'
		const c6 = p.colors[6]?.hex || '#27AE60'
		const c7 = p.colors[7]?.hex || '#FFFFFF'
		const c8 = p.colors[8]?.hex || '#D4C5A9'
		const c9 = p.colors[9]?.hex || '#FFF8E7'

		const bg = assignments.background || map.background || c0
		const surface = assignments.surface || assignments.cardBackground || map.surface || c1
		const surfaceAlt = assignments.surfaceAlt || assignments.cardTagBackground || assignments.formInput || map.surfaceAlt || c9
		const text = assignments.text || assignments.headline || assignments.cardHeadline || map.text || c2
		const textMuted = assignments.textMuted || assignments.paragraph || assignments.cardParagraph || assignments.label || map.textMuted || c3
		const primary = assignments.primary || assignments.button || assignments.formButton || assignments.link || assignments.tertiary || map.primary || c4
		const primaryText = assignments.primaryText || assignments.buttonText || assignments.formButtonText || map.primaryText || c5
		const accent = assignments.accent || assignments.cardHighlight || assignments.secondary || map.accent || c6
		const accentText = assignments.accentText || map.accentText || c7
		const border = assignments.border || assignments.stroke || map.border || c8

		return {
			...map,
			...assignments,
			background: bg,
			surface: surface,
			surfaceAlt: surfaceAlt,
			text: text,
			textMuted: textMuted,
			primary: primary,
			primaryText: primaryText,
			accent: accent,
			accentText: accentText,
			border: border,
		}
	})

	// Actions
	function setActivePalette(id: string) {
		activePaletteId.value = id
	}

	function addPalette(name: string, initialBg?: string) {
		const newId = `p_${Date.now()}`
		const bg = initialBg || '#FFFFFF'
		const newPalette: Palette = {
			id: newId,
			name: name || 'New Palette',
			theme: 'light',
			colors: [
				{ id: `c_${Date.now()}_1`, key: 'background', label: 'Background', hex: bg },
				{ id: `c_${Date.now()}_2`, key: 'surface', label: 'Surface', hex: '#F0F0F0' },
				{ id: `c_${Date.now()}_3`, key: 'surfaceAlt', label: 'Surface Alt', hex: '#FAFAFA' },
				{ id: `c_${Date.now()}_4`, key: 'text', label: 'Headline & Text', hex: '#1E293B' },
				{ id: `c_${Date.now()}_5`, key: 'textMuted', label: 'Paragraph & Muted', hex: '#64748B' },
				{ id: `c_${Date.now()}_6`, key: 'primary', label: 'Button & Primary', hex: '#3B82F6' },
				{ id: `c_${Date.now()}_7`, key: 'primaryText', label: 'Button Text', hex: '#FFFFFF' },
				{ id: `c_${Date.now()}_8`, key: 'accent', label: 'Accent & Highlight', hex: '#10B981' },
				{ id: `c_${Date.now()}_9`, key: 'accentText', label: 'Accent Text', hex: '#FFFFFF' },
				{ id: `c_${Date.now()}_10`, key: 'border', label: 'Border & Stroke', hex: '#CBD5E1' },
			],
			assignments: {},
		}
		palettes.value.push(newPalette)
		activePaletteId.value = newId
	}

	function removePalette(id: string) {
		palettes.value = palettes.value.filter((p) => p.id !== id)
		if (activePaletteId.value === id) {
			activePaletteId.value = palettes.value[0]?.id || ''
		}
	}

	function updatePaletteName(paletteId: string, newName: string) {
		const p = palettes.value.find((item) => item.id === paletteId)
		if (p) {
			p.name = newName
		}
	}

	function duplicatePalette(paletteId: string) {
		const source = palettes.value.find((p) => p.id === paletteId)
		if (!source) return
		const newId = `p_${Date.now()}`
		const newPalette: Palette = {
			id: newId,
			name: `${source.name} (Copy)`,
			theme: source.theme || 'light',
			colors: source.colors.map((c, i) => ({
				...c,
				id: `c_${Date.now()}_${i}`,
			})),
			assignments: { ...(source.assignments || {}) },
		}
		palettes.value.push(newPalette)
		activePaletteId.value = newId
	}

	// Updates the base color swatch in the palette's pool
	function updateColorHex(paletteId: string, colorId: string, hex: string) {
		const p = palettes.value.find((item) => item.id === paletteId)
		if (!p) return
		const color = p.colors.find((c) => c.id === colorId)
		if (color) {
			color.hex = hex.toUpperCase()
		}
	}

	function updateColorLabel(paletteId: string, colorId: string, label: string) {
		const p = palettes.value.find((item) => item.id === paletteId)
		if (!p) return
		const color = p.colors.find((c) => c.id === colorId)
		if (color) {
			color.label = label
		}
	}

	/**
	 * Assigns a component role (e.g. background, headline, button, cardBackground) to a chosen hex from the palette.
	 */
	function assignRoleColor(roleKey: string, hex: string) {
		const p = rawActivePalette.value
		if (!p.assignments) {
			p.assignments = {}
		}
		p.assignments[roleKey] = hex.toUpperCase()
	}

	/**
	 * Clears custom role assignments and resets components to their default palette mapping
	 */
	function resetRoleAssignments() {
		const p = rawActivePalette.value
		p.assignments = {}
	}

	/**
	 * Adds a new color role to a palette without any upper limit!
	 */
	function addColor(paletteId: string, label?: string, hex?: string) {
		const p = palettes.value.find((item) => item.id === paletteId)
		if (!p) return
		const count = p.colors.length + 1
		const newColor: PaletteColor = {
			id: `c_${Date.now()}`,
			key: `custom_${count}`,
			label: label || `Color ${count}`,
			hex: hex || '#6366F1',
		}
		p.colors.push(newColor)
	}

	/**
	 * Removes a color role from a palette (Min 3 rule).
	 */
	function removeColor(paletteId: string, colorId: string): boolean {
		const p = palettes.value.find((item) => item.id === paletteId)
		if (!p) return false
		if (p.colors.length <= 3) {
			return false
		}
		p.colors = p.colors.filter((c) => c.id !== colorId)
		return true
	}

	function resetToDefaults() {
		palettes.value = JSON.parse(JSON.stringify(INITIAL_PALETTES))
		activePaletteId.value = 'p1'
	}

	return {
		palettes,
		activePaletteId,
		rawActivePalette,
		activePalette,
		activePaletteSwatches,
		resolvedColors,
		setActivePalette,
		addPalette,
		removePalette,
		updatePaletteName,
		duplicatePalette,
		updateColorHex,
		updateColorLabel,
		assignRoleColor,
		resetRoleAssignments,
		addColor,
		removeColor,
		resetToDefaults,
	}
})
