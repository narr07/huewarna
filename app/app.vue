<script setup lang="ts">
	import { computed, watch, onMounted } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const c = computed(() => paletteStore.resolvedColors)

	function updateRootColors(colors: typeof c.value) {
		if (typeof document !== 'undefined') {
			const root = document.documentElement
			root.style.setProperty('--palette-bg', colors.background)
			root.style.setProperty('--palette-surface', colors.surface)
			root.style.setProperty('--palette-surface-alt', colors.surfaceAlt)
			root.style.setProperty('--palette-text', colors.text)
			root.style.setProperty('--palette-text-muted', colors.textMuted)
			root.style.setProperty('--palette-primary', colors.primary)
			root.style.setProperty('--palette-primary-text', colors.primaryText)
			root.style.setProperty('--palette-accent', colors.accent)
			root.style.setProperty('--palette-accent-text', colors.accentText)
			root.style.setProperty('--palette-border', colors.border)

			// Map to Nuxt UI v4 internal theme tokens
			root.style.setProperty('--ui-bg', colors.surface)
			root.style.setProperty('--ui-bg-elevated', colors.surfaceAlt)
			root.style.setProperty('--ui-text', colors.text)
			root.style.setProperty('--ui-text-muted', colors.textMuted)
			root.style.setProperty('--ui-border', colors.border)
			root.style.setProperty('--ui-primary', colors.primary)
		}
	}

	onMounted(() => {
		updateRootColors(c.value)
	})

	watch(c, (newColors) => {
		updateRootColors(newColors)
	}, { deep: true })
</script>

<template>
	<UApp>
		<NuxtPage />
	</UApp>
</template>
