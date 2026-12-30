<script setup lang="ts">
	import { computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore, type PageName } from '~/stores/page'

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const c = computed(() => paletteStore.resolvedColors)
	const activePalette = computed(() => paletteStore.activePalette)

	const footerLinks: { page: PageName; label: string }[] = [
		{ page: 'home', label: 'Home' },
		{ page: 'components', label: 'Components' },
		{ page: 'typography', label: 'Typography' },
		{ page: 'articles', label: 'Articles' },
		{ page: 'login', label: 'Login Demo' },
		{ page: 'dashboard', label: 'Dashboard' },
		{ page: 'settings', label: 'Settings' },
	]

	const footerHues = computed(() => [
		{
			title: 'Elements',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Link', hex: c.value.primary },
			],
		},
	])
</script>

<template>
	<footer
		class="px-6 py-12 md:px-12 md:py-16 border-t transition-colors select-none"
		:style="{
			backgroundColor: c.background,
			borderColor: c.border,
		}"
	>
		<div class="max-w-5xl mx-auto space-y-10">
			<!-- Contextual Footer Hues -->
			<SectionHues :categories="footerHues" />

			<div class="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 border-t" :style="{ borderColor: c.border + '60' }">
				<div class="flex items-center gap-3">
					<span class="text-2xl">🎨</span>
					<div>
						<p
							class="text-sm font-extrabold"
							:style="{ color: c.text }"
						>
							HueWarna
						</p>
						<p
							class="text-xs"
							:style="{ color: c.textMuted }"
						>
							Curated colors in context • Built with Nuxt 4 & Nuxt UI
						</p>
					</div>
				</div>

				<!-- Nav links -->
				<div class="flex flex-wrap items-center gap-4 text-xs">
					<button
						v-for="link in footerLinks"
						:key="link.page"
						type="button"
						class="hover:underline font-medium cursor-pointer"
						:style="{ color: c.textMuted }"
						@click="pageStore.navigate(link.page)"
					>
						{{ link.label }}
					</button>
				</div>

				<div class="text-xs text-center md:text-right">
					<p :style="{ color: c.textMuted }">
						Active Theme: <strong :style="{ color: c.primary }">{{ activePalette.name }}</strong>
					</p>
					<p
						class="text-[11px] mt-0.5"
						:style="{ color: c.textMuted }"
					>
						© {{ new Date().getFullYear() }} HueWarna by <a href="https://permadi.dev" target="_blank" rel="noopener" class="underline">Dinar Permadi</a>. All rights reserved.
					</p>
				</div>
			</div>
		</div>
	</footer>
</template>
