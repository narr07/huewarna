// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2026-01-01',
	future: {
		compatibilityVersion: 4,
	},
	devtools: { enabled: true },
	nitro: {
		preset: 'cloudflare-pages',
		prerender: {
			crawlLinks: true,
			routes: ['/'],
		},
	},
	modules: [
		'@nuxt/ui',
		'@pinia/nuxt',
		'@vueuse/nuxt',
	],
	css: ['~/assets/css/main.css'],
	app: {
		head: {
			title: 'HueWarna - Curated Color Palettes in Real-World UI Context',
			htmlAttrs: {
				lang: 'id',
			},
			meta: [
				{ charset: 'utf-8' },
				{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
				{
					name: 'description',
					content:
						'HueWarna adalah platform kurasi palet warna dan inspirasi desain interaktif dengan simulasi tampilan nyata pada komponen UI, teori hue, dan rasio kontras WCAG.',
				},
				{ name: 'keywords', content: 'color palette, palet warna, hue, tint, shade, tone, ui design, nuxt ui, tailwind css, web design, color theory' },
				{ name: 'author', content: 'HueWarna' },

				// Open Graph / Facebook
				{ property: 'og:type', content: 'website' },
				{ property: 'og:url', content: 'https://huewarna.permadi.dev/' },
				{ property: 'og:title', content: 'HueWarna - Curated Color Palettes in Real-World UI Context' },
				{
					property: 'og:description',
					content:
						'Eksplorasi dan uji coba palet warna harmonis dalam konteks UI nyata dengan Nuxt UI v4 dan Tailwind CSS v4.',
				},
				{ property: 'og:site_name', content: 'HueWarna' },

				// Twitter Cards
				{ name: 'twitter:card', content: 'summary_large_image' },
				{ name: 'twitter:url', content: 'https://huewarna.permadi.dev/' },
				{ name: 'twitter:title', content: 'HueWarna - Curated Color Palettes in Real-World UI Context' },
				{
					name: 'twitter:description',
					content:
						'Eksplorasi dan uji coba palet warna harmonis dalam konteks UI nyata dengan Nuxt UI v4 dan Tailwind CSS v4.',
				},
			],
			link: [
				{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.ico' },
				{ rel: 'canonical', href: 'https://huewarna.permadi.dev/' },
			],
		},
	},
})
