// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devtools: { enabled: true },

	app: {
		baseURL: '/',
		buildAssetsDir: 'assets',
		head: {
			title: 'Kantina Marmakas - Flavours Journey',
			link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png?v3' }],
		},
	},

	modules: [
		'@nuxtjs/tailwindcss',
		'@nuxtjs/google-fonts',
		'@vueuse/nuxt',
		'@nuxt/icon',
		[
			'@storyblok/nuxt',
			{
				clientOptions: {
					accessToken: process.env.NUXT_PUBLIC_STORYBLOK_TOKEN,
					region: 'eu',
				},
			},
		],
	],
	// The site is hosted statically, so icons come from the Iconify API rather than a server route
	icon: {
		provider: 'iconify',
		mode: 'svg',
	},
	googleFonts: {
		families: {
			'Open+Sans': [400, 500, 600, 700],
			Inter: [400, 500, 600, 700],
		},
	},
	nitro: {
		routeRules: {
			'/': {
				ssr: false,
			},
		},
	},
});
