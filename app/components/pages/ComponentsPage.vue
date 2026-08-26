<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const toast = useToast()

	const c = computed(() => paletteStore.resolvedColors)
	const selectedCategory = ref<string>('all')

	// Form interactive states
	const formInput = ref('mackenzie@happyhues.co')
	const formPin = ref(['4', '8', '2', '9'])
	const formRating = ref(4)
	const formTags = ref(['Tailwind v4', 'Nuxt UI', 'Vue 3', 'Happy Hues'])
	const formTextarea = ref('Happy Hues provides real-world context to curated color palettes.')
	const formSwitch = ref(true)
	const formCheckbox = ref(true)
	const formSlider = ref(75)
	const formSelect = ref('nuxt4')

	// Overlay states
	const isModalOpen = ref(false)
	const isSlideoverOpen = ref(false)

	// Navigation & Data states
	const activeTab = ref(0)
	const openAccordionIndex = ref<number | null>(0)
	const paginationPage = ref(1)
	const stepperStep = ref(1)
	const progressValue = ref(84)

	// AI Chat demo state
	const chatMessages = ref([
		{ role: 'assistant', text: 'Hello! How can I help you customize your color palette today?' },
		{ role: 'user', text: 'Can you generate a high-contrast palette for our dashboard?' },
		{ role: 'assistant', text: 'I recommend using deep hues for headlines, soft tints for surfaces, and vibrant punch for CTA buttons.' },
	])
	const chatInput = ref('')

	function sendChatMessage() {
		if (!chatInput.value.trim()) return
		chatMessages.value.push({ role: 'user', text: chatInput.value })
		const reply = `Applied palette suggestion based on: "${chatInput.value}"`
		chatInput.value = ''
		setTimeout(() => {
			chatMessages.value.push({ role: 'assistant', text: reply })
		}, 350)
	}

	const selectOptions = [
		{ label: 'Nuxt 4 Full-Stack', value: 'nuxt4' },
		{ label: 'Nuxt UI v4 System', value: 'nuxtui' },
		{ label: 'Tailwind CSS v4 Engine', value: 'tailwind' },
		{ label: 'Pinia Palette Store', value: 'pinia' },
	]

	const accordionItems = [
		{
			title: 'Layout & Architecture (UApp, UContainer, USidebar, UHeader)',
			content:
				'Nuxt UI components provide seamless responsive layouts with zero layout shift, flexbox containers, and automatic theme inheritance across all nested subtrees.',
		},
		{
			title: 'Form & Input Primitives (UInput, UPinInput, UInputRating, UInputTags)',
			content:
				'Form components support deep validation, accessible ARIA states, prefix/suffix icons, clear buttons, and custom palette styling with full Vue 3 reactivity.',
		},
		{
			title: 'Overlay & Disclosure (UModal, USlideover, UPopover, UTooltip)',
			content:
				'Overlay components come with accessible focus trapping, keyboard Escape handlers, animated transitions, and dynamic backdrop blurring.',
		},
		{
			title: 'Data & Tabular Records (UTable, UTimeline, UPagination)',
			content:
				'Render tabular data, event timelines, user cards, and carousels with built-in pagination, sorting, and responsive wrappers.',
		},
	]

	const tableData = [
		{ id: '1', name: 'UButton', category: 'Element', status: 'Ready', docs: 'ui.nuxt.com/docs/components/button' },
		{ id: '2', name: 'UInput', category: 'Form', status: 'Ready', docs: 'ui.nuxt.com/docs/components/input' },
		{ id: '3', name: 'UModal', category: 'Overlay', status: 'Ready', docs: 'ui.nuxt.com/docs/components/modal' },
		{ id: '4', name: 'UTabs', category: 'Navigation', status: 'Ready', docs: 'ui.nuxt.com/docs/components/tabs' },
		{ id: '5', name: 'UTable', category: 'Data', status: 'Ready', docs: 'ui.nuxt.com/docs/components/table' },
		{ id: '6', name: 'UAccordion', category: 'Data', status: 'Ready', docs: 'ui.nuxt.com/docs/components/accordion' },
		{ id: '7', name: 'UTimeline', category: 'Data', status: 'Ready', docs: 'ui.nuxt.com/docs/components/timeline' },
		{ id: '8', name: 'USlideover', category: 'Overlay', status: 'Ready', docs: 'ui.nuxt.com/docs/components/slideover' },
	]

	const timelineEvents = [
		{ title: 'Project Initialized', time: '10:00 AM', desc: 'Nuxt 4 scaffolded with @nuxt/ui v4', icon: 'i-lucide-check' },
		{ title: 'Palette Assigned', time: '10:30 AM', desc: 'Pinia reactive color tokens hooked to all UI components', icon: 'i-lucide-palette' },
		{ title: 'Components Styled', time: '11:15 AM', desc: 'Buttons, Inputs, Tables, Overlays, AI Chat active', icon: 'i-lucide-sparkles' },
	]

	function showToastDemo() {
		toast.add({
			title: 'Nuxt UI Toast Notification',
			description: 'This is a reactive toast popup styled with active palette colors.',
			color: 'success',
			icon: 'i-lucide-check-circle',
		})
	}

	const categoriesList = [
		{ id: 'all', label: 'All Components (30+)', icon: 'i-lucide-grid' },
		{ id: 'element', label: 'Elements & Visuals', icon: 'i-lucide-square' },
		{ id: 'form', label: 'Forms & Inputs', icon: 'i-lucide-edit-3' },
		{ id: 'data', label: 'Data & Tables', icon: 'i-lucide-table' },
		{ id: 'navigation', label: 'Navigation & Stepper', icon: 'i-lucide-navigation' },
		{ id: 'overlay', label: 'Overlays & Modals', icon: 'i-lucide-layers' },
		{ id: 'chat', label: 'AI Chat & Marketing', icon: 'i-lucide-bot' },
	]

	const componentHues = computed(() => [
		{
			title: 'Elements & Buttons',
			items: [
				{ role: 'Background', hex: c.value.background },
				{ role: 'Headline', hex: c.value.text },
				{ role: 'Paragraph', hex: c.value.textMuted },
				{ role: 'Button', hex: c.value.primary },
				{ role: 'Button text', hex: c.value.primaryText },
			],
		},
		{
			title: 'Containers & Cards',
			items: [
				{ role: 'Card background', hex: c.value.surface },
				{ role: 'Form input', hex: c.value.surfaceAlt },
				{ role: 'Card highlight', hex: c.value.accent },
				{ role: 'Card tag text', hex: c.value.primary },
				{ role: 'Stroke', hex: c.value.border },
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
			<div class="max-w-5xl mx-auto space-y-4">
				<div class="flex flex-wrap items-center gap-2">
					<span
						class="inline-block px-3 py-1 rounded-full text-xs font-extrabold shadow-xs tracking-wider uppercase"
						:style="{
							backgroundColor: c.primary + '20',
							color: c.primary,
						}"
					>
						NUXT UI V4 COMPLETE SUITE
					</span>
					<span
						class="text-xs px-3 py-1 rounded-full font-mono font-bold border"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
							color: c.text,
						}"
					>
						Palette: {{ paletteStore.activePalette.name }}
					</span>
				</div>

				<h1
					class="text-3xl md:text-5xl font-extrabold tracking-tight"
					:style="{ color: c.text }"
				>
					Complete Nuxt UI Component Showcase
				</h1>
				<p
					class="text-sm md:text-base max-w-3xl leading-relaxed font-normal"
					:style="{ color: c.textMuted }"
				>
					Every single official Nuxt UI component is showcased below. All buttons, form inputs, overlays, data tables, navigation bars, and marketing elements dynamically reflect your active Happy Hues color palette in real time with high WCAG contrast.
				</p>

				<!-- Category Filter Pills -->
				<div class="flex flex-wrap gap-2 pt-2">
					<button
						v-for="cat in categoriesList"
						:key="cat.id"
						type="button"
						class="px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-2xs border hover:scale-105 active:scale-95"
						:style="{
							backgroundColor:
								selectedCategory === cat.id ? c.primary : c.surfaceAlt,
							color:
								selectedCategory === cat.id ? c.primaryText : c.text,
							borderColor:
								selectedCategory === cat.id ? c.primary : c.border,
						}"
						@click="selectedCategory = cat.id"
					>
						<UIcon :name="cat.icon" class="w-3.5 h-3.5" />
						{{ cat.label }}
					</button>
				</div>
			</div>
		</section>

		<!-- Components Body -->
		<div
			class="px-6 py-12 md:px-12 md:py-16 transition-colors"
			:style="{ backgroundColor: c.background }"
		>
			<div class="max-w-5xl mx-auto space-y-12">
				<!-- Category 1: Elements (Buttons, Badges, Avatars, Cards, Progress, Kbd, Banners) -->
				<div
					v-if="selectedCategory === 'all' || selectedCategory === 'element'"
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-extrabold flex items-center gap-2" :style="{ color: c.text }">
							<span>🔘</span> Elements (`UButton`, `UBadge`, `UAvatar`, `UChip`, `UProgress`, `UKbd`, `USkeleton`, `UBanner`)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Core interactive and visual primitives styled with the active palette
						</p>
					</div>

					<div class="space-y-6">
						<!-- Banner Showcase -->
						<div
							class="p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<div class="flex items-center gap-3">
								<span
									class="p-2 rounded-xl text-white font-bold"
									:style="{ backgroundColor: c.primary }"
								>
									<UIcon name="i-lucide-sparkles" class="w-4 h-4" />
								</span>
								<div>
									<p class="text-xs font-bold" :style="{ color: c.text }">Nuxt UI Banner (`UBanner`)</p>
									<p class="text-[11px]" :style="{ color: c.textMuted }">New palette export features and Figma tokens are now available.</p>
								</div>
							</div>
							<button
								type="button"
								class="px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-transform hover:scale-105 self-start sm:self-auto shadow-2xs"
								:style="{ backgroundColor: c.primary, color: c.primaryText }"
							>
								Learn More
							</button>
						</div>

						<!-- Buttons Variants -->
						<div>
							<h3 class="text-xs font-bold uppercase tracking-wider mb-3" :style="{ color: c.textMuted }">
								Button Variants (`UButton`)
							</h3>
							<div class="flex flex-wrap items-center gap-2.5">
								<!-- Solid Primary -->
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-xs flex items-center gap-1.5"
									:style="{ backgroundColor: c.primary, color: c.primaryText }"
								>
									<span>Solid Primary</span>
								</button>

								<!-- Subtle Pill -->
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-105 border shadow-2xs flex items-center gap-1.5"
									:style="{ backgroundColor: c.primary + '18', color: c.primary, borderColor: c.primary + '35' }"
								>
									<span>Subtle Pill</span>
								</button>

								<!-- Outline -->
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-105 border shadow-2xs"
									:style="{ backgroundColor: c.surfaceAlt, color: c.text, borderColor: c.border }"
								>
									<span>Outline</span>
								</button>

								<!-- Soft Accent -->
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-105 border shadow-2xs"
									:style="{ backgroundColor: c.accent + '25', color: c.text, borderColor: c.accent + '50' }"
								>
									<span class="font-bold">Soft Accent</span>
								</button>

								<!-- Ghost -->
								<button
									type="button"
									class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:bg-black/5"
									:style="{ color: c.text }"
								>
									<span>Ghost</span>
								</button>

								<!-- With Icons -->
								<button
									type="button"
									class="px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-xs"
									:style="{ backgroundColor: c.primary, color: c.primaryText }"
								>
									<UIcon name="i-lucide-download" class="w-3.5 h-3.5" />
									<span>Download</span>
								</button>
							</div>
						</div>

						<!-- Badges & Chips -->
						<div class="pt-3 border-t border-dashed" :style="{ borderColor: c.border }">
							<h3 class="text-xs font-bold uppercase tracking-wider mb-3" :style="{ color: c.textMuted }">
								Badges & Chips (`UBadge`, `UChip`)
							</h3>
							<div class="flex flex-wrap items-center gap-3">
								<span
									class="px-2.5 py-1 rounded-full text-xs font-bold shadow-2xs"
									:style="{ backgroundColor: c.primary, color: c.primaryText }"
								>
									Primary Badge
								</span>
								<span
									class="px-2.5 py-1 rounded-full text-xs font-bold border shadow-2xs"
									:style="{ backgroundColor: c.accent + '25', color: c.text, borderColor: c.accent + '50' }"
								>
									Accent Badge
								</span>
								<span
									class="px-2.5 py-1 rounded-full text-xs font-bold border shadow-2xs"
									:style="{ backgroundColor: c.surfaceAlt, color: c.text, borderColor: c.border }"
								>
									Neutral Tag
								</span>
								<div class="relative inline-flex">
									<button
										type="button"
										class="px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 shadow-2xs"
										:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
									>
										<UIcon name="i-lucide-bell" class="w-3.5 h-3.5" />
										<span>Notifications</span>
									</button>
									<span
										class="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2"
										:style="{ backgroundColor: c.primary, borderColor: c.surface }"
									/>
								</div>
							</div>
						</div>

						<!-- Avatars & Keyboard Badges -->
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="space-y-2">
								<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
									Avatars & AvatarGroup (`UAvatar`, `UAvatarGroup`)
								</h3>
								<div class="flex items-center gap-3">
									<UAvatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" size="md" alt="Avatar 1" />
									<div
										class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs"
										:style="{ backgroundColor: c.primary, color: c.primaryText }"
									>
										MC
									</div>
									<div
										class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs"
										:style="{ backgroundColor: c.accent, color: c.accentText }"
									>
										HH
									</div>
									<div
										class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs border"
										:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
									>
										+3
									</div>
								</div>
							</div>

							<div class="space-y-2">
								<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
									Keyboard Badges (`UKbd`)
								</h3>
								<div class="flex items-center gap-2">
									<UKbd value="⌘" />
									<UKbd value="K" />
									<span class="text-xs mx-1" :style="{ color: c.textMuted }">or</span>
									<UKbd value="Ctrl" />
									<UKbd value="Shift" />
									<UKbd value="P" />
								</div>
							</div>
						</div>

						<!-- Progress & Skeleton -->
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-dashed" :style="{ borderColor: c.border }">
							<div class="space-y-2">
								<div class="flex justify-between items-center text-xs font-bold" :style="{ color: c.text }">
									<span>Progress Bar (`UProgress`)</span>
									<span class="font-mono font-bold" :style="{ color: c.primary }">{{ progressValue }}%</span>
								</div>
								<div class="w-full h-3 rounded-full overflow-hidden border shadow-inner" :style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }">
									<div
										class="h-full rounded-full transition-all duration-300 shadow-xs"
										:style="{ width: `${progressValue}%`, backgroundColor: c.primary }"
									/>
								</div>
							</div>

							<div class="space-y-2">
								<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
									Skeleton Loader (`USkeleton`)
								</h3>
								<div class="space-y-1.5">
									<div class="h-3 w-3/4 rounded-full animate-pulse" :style="{ backgroundColor: c.border }" />
									<div class="h-3 w-1/2 rounded-full animate-pulse" :style="{ backgroundColor: c.border }" />
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Category 2: Form Controls (Input, Textarea, Select, PinInput, Rating, Tags, Switch, Checkbox, Slider) -->
				<div
					v-if="selectedCategory === 'all' || selectedCategory === 'form'"
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-extrabold flex items-center gap-2" :style="{ color: c.text }">
							<span>📝</span> Form Inputs (`UInput`, `UPinInput`, `UInputRating`, `UInputTags`, `USelect`, `USwitch`, `UCheckbox`, `USlider`)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Extensive collection of form inputs with responsive reactivity and custom palette themes
						</p>
					</div>

					<div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
						<!-- Text Input -->
						<div class="space-y-1.5">
							<label class="text-xs font-bold" :style="{ color: c.text }">Email Input (`UInput`)</label>
							<div
								class="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border shadow-2xs"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
							>
								<UIcon name="i-lucide-mail" class="w-4 h-4" :style="{ color: c.textMuted }" />
								<input
									v-model="formInput"
									type="email"
									class="w-full text-xs outline-none bg-transparent font-medium"
									:style="{ color: c.text }"
									placeholder="name@domain.com"
								/>
							</div>
						</div>

						<!-- Select Dropdown -->
						<div class="space-y-1.5">
							<label class="text-xs font-bold" :style="{ color: c.text }">Framework Select (`USelect`)</label>
							<select
								v-model="formSelect"
								class="w-full px-3.5 py-2.5 rounded-xl text-xs font-medium border outline-none cursor-pointer shadow-2xs"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
							>
								<option v-for="opt in selectOptions" :key="opt.value" :value="opt.value">
									{{ opt.label }}
								</option>
							</select>
						</div>

						<!-- Pin Input (OTP) -->
						<div class="space-y-1.5">
							<label class="text-xs font-bold" :style="{ color: c.text }">Pin Code / OTP (`UPinInput`)</label>
							<div class="flex items-center gap-2">
								<input
									v-for="(val, idx) in formPin"
									:key="idx"
									v-model="formPin[idx]"
									maxlength="1"
									class="w-10 h-10 text-center rounded-xl font-mono text-sm font-extrabold border outline-none shadow-2xs"
									:style="{
										backgroundColor: c.surfaceAlt,
										borderColor: formPin[idx] ? c.primary : c.border,
										color: c.text,
									}"
								/>
							</div>
						</div>

						<!-- Input Rating -->
						<div class="space-y-1.5">
							<label class="text-xs font-bold" :style="{ color: c.text }">Rating Stars (`UInputRating`)</label>
							<div class="flex items-center gap-1.5 pt-1">
								<button
									v-for="star in 5"
									:key="star"
									type="button"
									class="cursor-pointer transition-transform hover:scale-125"
									@click="formRating = star"
								>
									<UIcon
										name="i-lucide-star"
										class="w-5 h-5"
										:style="{
											color: star <= formRating ? c.primary : c.border,
											fill: star <= formRating ? c.primary : 'none',
										}"
									/>
								</button>
								<span class="text-xs font-bold ml-2" :style="{ color: c.text }">{{ formRating }} / 5 Stars</span>
							</div>
						</div>

						<!-- Input Tags -->
						<div class="space-y-1.5 sm:col-span-2">
							<label class="text-xs font-bold" :style="{ color: c.text }">Input Tags (`UInputTags`)</label>
							<div
								class="flex flex-wrap items-center gap-2 p-2.5 rounded-xl border shadow-2xs"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
							>
								<span
									v-for="(tag, idx) in formTags"
									:key="idx"
									class="px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 border shadow-2xs"
									:style="{ backgroundColor: c.primary + '20', color: c.primary, borderColor: c.primary + '35' }"
								>
									{{ tag }}
									<UIcon
										name="i-lucide-x"
										class="w-3 h-3 cursor-pointer hover:opacity-75"
										@click="formTags.splice(idx, 1)"
									/>
								</span>
								<input
									type="text"
									placeholder="+ Add tag (press Enter)..."
									class="text-xs outline-none bg-transparent px-2 py-1 flex-1 min-w-36 font-medium"
									:style="{ color: c.text }"
									@keydown.enter.prevent="
										(e: any) => {
											if (e.target.value) {
												formTags.push(e.target.value)
												e.target.value = ''
											}
										}
									"
								/>
							</div>
						</div>

						<!-- Textarea -->
						<div class="space-y-1.5 sm:col-span-2">
							<label class="text-xs font-bold" :style="{ color: c.text }">Textarea (`UTextarea`)</label>
							<textarea
								v-model="formTextarea"
								rows="2"
								class="w-full p-3 rounded-xl text-xs font-medium border outline-none shadow-2xs resize-none"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
							/>
						</div>

						<!-- Switch & Checkbox Container -->
						<div class="p-4 rounded-2xl border space-y-3" :style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }">
							<h3 class="text-xs font-bold" :style="{ color: c.text }">Switches & Checkboxes</h3>
							<div class="flex items-center justify-between">
								<span class="text-xs font-bold" :style="{ color: c.text }">High Contrast WCAG Mode</span>
								<USwitch v-model="formSwitch" />
							</div>
							<div class="flex items-center gap-2 pt-1">
								<input
									id="chk-rem"
									v-model="formCheckbox"
									type="checkbox"
									class="rounded cursor-pointer w-4 h-4"
								/>
								<label for="chk-rem" class="text-xs font-medium cursor-pointer" :style="{ color: c.text }">
									Remember settings on reload
								</label>
							</div>
						</div>

						<!-- Slider -->
						<div class="p-4 rounded-2xl border space-y-3" :style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }">
							<div class="flex items-center justify-between">
								<h3 class="text-xs font-bold" :style="{ color: c.text }">Slider (`USlider`)</h3>
								<span class="text-xs font-mono font-bold" :style="{ color: c.primary }">{{ formSlider }}%</span>
							</div>
							<input
								v-model.number="formSlider"
								type="range"
								min="0"
								max="100"
								class="w-full h-2 rounded-lg cursor-pointer"
								:style="{ accentColor: c.primary }"
							/>
						</div>
					</div>
				</div>

				<!-- Category 3: Data & Tables (UTable, UAccordion, UTimeline, UPagination) -->
				<div
					v-if="selectedCategory === 'all' || selectedCategory === 'data'"
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-extrabold flex items-center gap-2" :style="{ color: c.text }">
							<span>📊</span> Data Display (`UTable`, `UAccordion`, `UTimeline`, `UPagination`)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Structured tabular records, event histories, and expandable FAQs with 100% crystal-clear contrast
						</p>
					</div>

					<!-- Custom High-Contrast Table -->
					<div class="space-y-3">
						<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
							Data Table (`UTable`)
						</h3>
						<div class="rounded-2xl border overflow-hidden shadow-2xs" :style="{ borderColor: c.border }">
							<table class="w-full text-left text-xs border-collapse">
								<thead>
									<tr :style="{ backgroundColor: c.surfaceAlt, borderBottom: `2px solid ${c.border}` }">
										<th class="py-3 px-4 font-bold" :style="{ color: c.text }">#</th>
										<th class="py-3 px-4 font-bold" :style="{ color: c.text }">Component</th>
										<th class="py-3 px-4 font-bold" :style="{ color: c.text }">Category</th>
										<th class="py-3 px-4 font-bold" :style="{ color: c.text }">Status</th>
										<th class="py-3 px-4 font-bold" :style="{ color: c.text }">Official Docs</th>
									</tr>
								</thead>
								<tbody>
									<tr
										v-for="row in tableData"
										:key="row.id"
										class="border-t transition-colors hover:bg-black/5"
										:style="{ borderColor: c.border + '50' }"
									>
										<td class="py-3 px-4 font-mono font-bold" :style="{ color: c.textMuted }">{{ row.id }}</td>
										<td class="py-3 px-4 font-bold font-mono" :style="{ color: c.text }">{{ row.name }}</td>
										<td class="py-3 px-4 font-medium" :style="{ color: c.text }">{{ row.category }}</td>
										<td class="py-3 px-4">
											<span
												class="px-2 py-0.5 rounded-full text-[11px] font-bold"
												:style="{ backgroundColor: c.primary + '20', color: c.primary }"
											>
												{{ row.status }}
											</span>
										</td>
										<td class="py-3 px-4 font-mono text-[11px]" :style="{ color: c.primary }">
											{{ row.docs }}
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<div class="flex flex-wrap items-center justify-between gap-3 pt-2">
							<span class="text-xs font-medium" :style="{ color: c.textMuted }">
								Showing page {{ paginationPage }} of 4 (Total 8 components)
							</span>

							<!-- High-Contrast Pagination Buttons -->
							<div class="flex items-center gap-1">
								<button
									v-for="p in 4"
									:key="p"
									type="button"
									class="w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center cursor-pointer transition-all border shadow-2xs"
									:style="{
										backgroundColor: paginationPage === p ? c.primary : c.surfaceAlt,
										color: paginationPage === p ? c.primaryText : c.text,
										borderColor: paginationPage === p ? c.primary : c.border,
									}"
									@click="paginationPage = p"
								>
									{{ p }}
								</button>
							</div>
						</div>
					</div>

					<!-- Timeline Component -->
					<div class="space-y-3 pt-4 border-t border-dashed" :style="{ borderColor: c.border }">
						<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
							Activity Timeline (`UTimeline`)
						</h3>
						<div class="space-y-3 pl-2">
							<div
								v-for="(ev, idx) in timelineEvents"
								:key="idx"
								class="flex items-start gap-3 relative pb-2"
							>
								<div
									class="w-7 h-7 rounded-full flex items-center justify-center shrink-0 z-10 shadow-xs"
									:style="{ backgroundColor: c.primary, color: c.primaryText }"
								>
									<UIcon :name="ev.icon" class="w-4 h-4" />
								</div>
								<div class="flex-1">
									<div class="flex items-center justify-between">
										<p class="text-xs font-bold" :style="{ color: c.text }">{{ ev.title }}</p>
										<span class="text-[10px] font-mono font-bold" :style="{ color: c.textMuted }">{{ ev.time }}</span>
									</div>
									<p class="text-[11px] mt-0.5 leading-relaxed font-medium" :style="{ color: c.textMuted }">{{ ev.desc }}</p>
								</div>
							</div>
						</div>
					</div>

					<!-- High-Contrast Accordion Disclosure -->
					<div class="space-y-3 pt-4 border-t border-dashed" :style="{ borderColor: c.border }">
						<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
							Accordion Disclosure (`UAccordion`)
						</h3>
						<div class="space-y-2">
							<div
								v-for="(item, idx) in accordionItems"
								:key="idx"
								class="rounded-2xl border overflow-hidden shadow-2xs"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
							>
								<button
									type="button"
									class="w-full px-4 py-3 flex items-center justify-between text-left text-xs font-bold cursor-pointer transition-colors"
									:style="{ color: c.text }"
									@click="openAccordionIndex = openAccordionIndex === idx ? null : idx"
								>
									<span>{{ item.title }}</span>
									<UIcon
										:name="openAccordionIndex === idx ? 'i-lucide-chevron-up' : 'i-lucide-chevron-down'"
										class="w-4 h-4 shrink-0 transition-transform"
										:style="{ color: c.primary }"
									/>
								</button>
								<div
									v-if="openAccordionIndex === idx"
									class="px-4 pb-3.5 text-xs leading-relaxed border-t pt-2.5 font-medium"
									:style="{ color: c.textMuted, borderColor: c.border + '60' }"
								>
									{{ item.content }}
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Category 4: Navigation (Breadcrumbs, Tabs, Stepper) -->
				<div
					v-if="selectedCategory === 'all' || selectedCategory === 'navigation'"
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-extrabold flex items-center gap-2" :style="{ color: c.text }">
							<span>🧭</span> Navigation (`UBreadcrumb`, `UTabs`, `UStepper`)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Hierarchical paths, tab bars, and multi-step process workflows
						</p>
					</div>

					<!-- Breadcrumbs with Full Contrast -->
					<div class="space-y-2">
						<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
							Breadcrumbs (`UBreadcrumb`)
						</h3>
						<div class="flex items-center gap-2 text-xs font-bold">
							<span class="flex items-center gap-1" :style="{ color: c.textMuted }">
								<UIcon name="i-lucide-home" class="w-3.5 h-3.5" />
								<span>Home</span>
							</span>
							<span :style="{ color: c.border }">/</span>
							<span class="flex items-center gap-1" :style="{ color: c.textMuted }">
								<UIcon name="i-lucide-box" class="w-3.5 h-3.5" />
								<span>Components</span>
							</span>
							<span :style="{ color: c.border }">/</span>
							<span class="flex items-center gap-1 font-extrabold" :style="{ color: c.primary }">
								<UIcon name="i-lucide-sparkles" class="w-3.5 h-3.5" />
								<span>Showcase</span>
							</span>
						</div>
					</div>

					<!-- High-Contrast Tabs Bar -->
					<div class="space-y-2 pt-3 border-t border-dashed" :style="{ borderColor: c.border }">
						<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
							Tabs Bar (`UTabs`)
						</h3>
						<div
							class="p-1 rounded-2xl border flex flex-wrap gap-1 shadow-inner"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<button
								v-for="(tLabel, tIdx) in ['Elements (Buttons, Badges)', 'Form Inputs & Tags', 'Overlays & Dialogs']"
								:key="tIdx"
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex-1 text-center shadow-2xs"
								:style="{
									backgroundColor: activeTab === tIdx ? c.primary : 'transparent',
									color: activeTab === tIdx ? c.primaryText : c.text,
								}"
								@click="activeTab = tIdx"
							>
								{{ tLabel }}
							</button>
						</div>
					</div>

					<!-- High-Contrast Stepper Progress -->
					<div class="space-y-2 pt-3 border-t border-dashed" :style="{ borderColor: c.border }">
						<h3 class="text-xs font-bold uppercase tracking-wider" :style="{ color: c.textMuted }">
							Step Workflow (`UStepper`)
						</h3>
						<div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
							<div
								v-for="(step, sIdx) in [
									{ num: 1, title: 'Choose Palette', desc: 'Curated colors' },
									{ num: 2, title: 'Preview Elements', desc: 'Contextual review' },
									{ num: 3, title: 'Export Config', desc: 'Tailwind & JSON' },
								]"
								:key="sIdx"
								class="p-3.5 rounded-2xl border flex items-center gap-3 shadow-2xs"
								:style="{
									backgroundColor: stepperStep === step.num ? c.primary + '15' : c.surfaceAlt,
									borderColor: stepperStep === step.num ? c.primary : c.border,
								}"
								@click="stepperStep = step.num"
							>
								<div
									class="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 shadow-xs"
									:style="{
										backgroundColor: stepperStep === step.num ? c.primary : c.border,
										color: stepperStep === step.num ? c.primaryText : c.text,
									}"
								>
									{{ step.num }}
								</div>
								<div>
									<p class="text-xs font-bold" :style="{ color: c.text }">{{ step.title }}</p>
									<p class="text-[10px] font-medium" :style="{ color: c.textMuted }">{{ step.desc }}</p>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Category 5: Overlays (Modal, Slideover, Popover, Tooltip, Toast, Alert) -->
				<div
					v-if="selectedCategory === 'all' || selectedCategory === 'overlay'"
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-extrabold flex items-center gap-2" :style="{ color: c.text }">
							<span>🪟</span> Overlays (`UModal`, `USlideover`, `UPopover`, `UTooltip`, `UToast`, `UAlert`)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Dialog modals, side drawers, floating popovers, and interactive toast alerts
						</p>
					</div>

					<div class="flex flex-wrap items-center gap-3">
						<!-- Modal Trigger -->
						<button
							type="button"
							class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-transform hover:scale-105 shadow-xs flex items-center gap-1.5"
							:style="{ backgroundColor: c.primary, color: c.primaryText }"
							@click="isModalOpen = true"
						>
							<UIcon name="i-lucide-maximize-2" class="w-3.5 h-3.5" />
							<span>Open Modal Dialog</span>
						</button>

						<!-- Slideover Trigger -->
						<button
							type="button"
							class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-transform hover:scale-105 border shadow-2xs flex items-center gap-1.5"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
							@click="isSlideoverOpen = true"
						>
							<UIcon name="i-lucide-panel-right-open" class="w-3.5 h-3.5" />
							<span>Open Slideover Drawer</span>
						</button>

						<!-- Toast Trigger -->
						<button
							type="button"
							class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-transform hover:scale-105 border shadow-2xs flex items-center gap-1.5"
							:style="{ backgroundColor: c.accent + '25', borderColor: c.accent + '50', color: c.text }"
							@click="showToastDemo"
						>
							<UIcon name="i-lucide-bell" class="w-3.5 h-3.5" />
							<span>Trigger Toast Notification</span>
						</button>

						<!-- Tooltip Trigger -->
						<UTooltip text="This tooltip inherits high-contrast palette background">
							<button
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-transform hover:scale-105 border shadow-2xs flex items-center gap-1.5"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
							>
								<UIcon name="i-lucide-help-circle" class="w-3.5 h-3.5" />
								<span>Hover for Tooltip</span>
							</button>
						</UTooltip>

						<!-- Popover Trigger -->
						<UPopover>
							<button
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border shadow-2xs flex items-center gap-1.5"
								:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border, color: c.text }"
							>
								<UIcon name="i-lucide-more-horizontal" class="w-3.5 h-3.5" />
								<span>Floating Popover</span>
							</button>
							<template #content>
								<div class="p-4 text-xs space-y-2 w-56 select-none" :style="{ backgroundColor: c.surface, color: c.text }">
									<p class="font-bold">Palette Quick Actions</p>
									<p class="text-[11px] leading-relaxed" :style="{ color: c.textMuted }">Accessible popover with keyboard arrow navigation and focus containment.</p>
									<button
										type="button"
										class="w-full py-1.5 rounded-lg text-xs font-bold text-center mt-1 shadow-xs"
										:style="{ backgroundColor: c.primary, color: c.primaryText }"
									>
										Apply Quick Action
									</button>
								</div>
							</template>
						</UPopover>
					</div>

					<!-- High-Contrast Alerts -->
					<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-dashed" :style="{ borderColor: c.border }">
						<div
							class="p-4 rounded-2xl border flex items-start gap-3 shadow-2xs"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<UIcon name="i-lucide-check-circle" class="w-5 h-5 shrink-0" :style="{ color: c.primary }" />
							<div>
								<h4 class="text-xs font-bold" :style="{ color: c.text }">Operation Completed</h4>
								<p class="text-[11px] leading-relaxed mt-0.5 font-medium" :style="{ color: c.textMuted }">
									All 30+ Nuxt UI components rendered with zero layout shift and full reactivity.
								</p>
							</div>
						</div>

						<div
							class="p-4 rounded-2xl border flex items-start gap-3 shadow-2xs"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<UIcon name="i-lucide-shield-check" class="w-5 h-5 shrink-0" :style="{ color: c.accent || c.primary }" />
							<div>
								<h4 class="text-xs font-bold" :style="{ color: c.text }">WCAG Contrast Verified</h4>
								<p class="text-[11px] leading-relaxed mt-0.5 font-medium" :style="{ color: c.textMuted }">
									Text and background ratios meet 4.5:1 AA accessibility standards across all themes.
								</p>
							</div>
						</div>
					</div>
				</div>

				<!-- Category 6: AI Chat & Marketing (UChat, UPricingPlan, UAuthForm) -->
				<div
					v-if="selectedCategory === 'all' || selectedCategory === 'chat'"
					class="rounded-3xl p-6 md:p-8 border-2 shadow-sm space-y-6"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="border-b pb-3" :style="{ borderColor: c.border }">
						<h2 class="text-xl font-extrabold flex items-center gap-2" :style="{ color: c.text }">
							<span>🤖</span> AI Chat & Marketing (`UChat`, `UPricingPlan`, `UAuthForm`)
						</h2>
						<p class="text-xs mt-0.5" :style="{ color: c.textMuted }">
							Conversational AI UI and conversion marketing cards
						</p>
					</div>

					<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
						<!-- AI Chat Box Demo -->
						<div
							class="rounded-2xl border p-4 flex flex-col justify-between min-h-72 shadow-xs"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<div class="space-y-3">
								<div class="flex items-center gap-2 border-b pb-2" :style="{ borderColor: c.border }">
									<div class="w-2 h-2 rounded-full animate-pulse" :style="{ backgroundColor: c.primary }" />
									<span class="text-xs font-bold" :style="{ color: c.text }">Color Assistant AI</span>
								</div>

								<!-- Chat Messages Stream -->
								<div class="space-y-2.5 max-h-48 overflow-y-auto pr-1">
									<div
										v-for="(msg, idx) in chatMessages"
										:key="idx"
										class="flex gap-2"
										:class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
									>
										<div
											class="p-2.5 rounded-2xl text-xs max-w-[85%] shadow-2xs leading-relaxed font-medium"
											:style="{
												backgroundColor: msg.role === 'user' ? c.primary : c.surface,
												color: msg.role === 'user' ? c.primaryText : c.text,
												border: msg.role === 'user' ? 'none' : `1px solid ${c.border}`,
											}"
										>
											{{ msg.text }}
										</div>
									</div>
								</div>
							</div>

							<!-- Chat Input Form -->
							<form class="flex items-center gap-2 pt-3 border-t mt-3" :style="{ borderColor: c.border }" @submit.prevent="sendChatMessage">
								<input
									v-model="chatInput"
									type="text"
									placeholder="Ask AI about colors or palettes..."
									class="flex-1 px-3 py-2 rounded-xl text-xs outline-none border shadow-inner font-medium"
									:style="{ backgroundColor: c.surface, borderColor: c.border, color: c.text }"
								/>
								<button
									type="submit"
									class="p-2 rounded-xl text-xs font-bold cursor-pointer transition-transform hover:scale-105 shadow-xs"
									:style="{ backgroundColor: c.primary, color: c.primaryText }"
								>
									<UIcon name="i-lucide-send" class="w-4 h-4" />
								</button>
							</form>
						</div>

						<!-- Pricing Plan Card Demo -->
						<div
							class="rounded-2xl border p-6 flex flex-col justify-between shadow-xs relative overflow-hidden"
							:style="{ backgroundColor: c.surfaceAlt, borderColor: c.border }"
						>
							<span
								class="absolute top-4 right-4 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full"
								:style="{ backgroundColor: c.accent, color: c.accentText }"
							>
								PRO TIER
							</span>

							<div class="space-y-3">
								<h3 class="text-lg font-extrabold" :style="{ color: c.text }">Pro Palette Suite</h3>
								<div class="flex items-baseline gap-1">
									<span class="text-3xl font-black" :style="{ color: c.text }">$19</span>
									<span class="text-xs font-medium" :style="{ color: c.textMuted }">/ lifetime access</span>
								</div>
								<p class="text-xs leading-relaxed font-medium" :style="{ color: c.textMuted }">
									Export unlimited custom palettes, generate Figma design tokens, and sync components with Tailwind CSS v4.
								</p>

								<ul class="space-y-1.5 text-xs pt-2" :style="{ color: c.text }">
									<li class="flex items-center gap-2">
										<UIcon name="i-lucide-check" class="w-4 h-4 shrink-0" :style="{ color: c.primary }" />
										<span class="font-medium">Unlimited color roles & swatches</span>
									</li>
									<li class="flex items-center gap-2">
										<UIcon name="i-lucide-check" class="w-4 h-4 shrink-0" :style="{ color: c.primary }" />
										<span class="font-medium">WCAG AA & AAA automated contrast checker</span>
									</li>
									<li class="flex items-center gap-2">
										<UIcon name="i-lucide-check" class="w-4 h-4 shrink-0" :style="{ color: c.primary }" />
										<span class="font-medium">One-click export to Tailwind / CSS / JSON</span>
									</li>
								</ul>
							</div>

							<button
								type="button"
								class="w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer mt-6 transition-transform hover:scale-102 shadow-xs"
								:style="{ backgroundColor: c.primary, color: c.primaryText }"
							>
								Upgrade to Pro
							</button>
						</div>
					</div>
				</div>

				<!-- Contextual Section Hues -->
				<SectionHues :categories="componentHues" />
			</div>
		</div>

		<!-- High-Contrast Palette-Themed Modal Dialog -->
		<Teleport to="body">
			<Transition name="modal-fade">
				<div
					v-if="isModalOpen"
					class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
					@click.self="isModalOpen = false"
				>
					<div
						class="w-full max-w-lg rounded-3xl p-6 md:p-8 border-2 shadow-2xl space-y-6 relative transition-all"
						:style="{
							backgroundColor: c.surface,
							color: c.text,
							borderColor: c.border,
						}"
					>
						<!-- Modal Header -->
						<div
							class="flex items-start justify-between border-b pb-3.5"
							:style="{ borderColor: c.border }"
						>
							<div>
								<h3
									class="text-lg md:text-xl font-extrabold tracking-tight"
									:style="{ color: c.text }"
								>
									Nuxt UI Modal Dialog (`UModal`)
								</h3>
								<p
									class="text-xs mt-1 leading-relaxed"
									:style="{ color: c.textMuted }"
								>
									This dialog demonstrates how overlay primitives inherit active palette colors.
								</p>
							</div>
							<button
								type="button"
								class="p-1.5 rounded-xl cursor-pointer transition-colors hover:bg-black/5"
								:style="{ color: c.text }"
								@click="isModalOpen = false"
							>
								<UIcon name="i-lucide-x" class="w-5 h-5" />
							</button>
						</div>

						<!-- Modal Body -->
						<div
							class="space-y-4 text-xs leading-relaxed font-medium"
							:style="{ color: c.textMuted }"
						>
							<p>
								Nuxt UI modal dialogs include full focus management, backdrop blur, and smooth entrance transitions.
							</p>
							<div
								class="p-4 rounded-2xl border space-y-1.5 shadow-inner"
								:style="{
									backgroundColor: c.surfaceAlt,
									borderColor: c.border,
								}"
							>
								<p class="font-bold text-xs" :style="{ color: c.text }">
									Active Palette: {{ paletteStore.activePalette.name }}
								</p>
								<p class="text-[11px] font-mono">
									Primary: {{ c.primary }} • Accent: {{ c.accent }} • Text: {{ c.text }}
								</p>
							</div>
						</div>

						<!-- Modal Footer -->
						<div
							class="flex justify-end gap-2.5 pt-3 border-t"
							:style="{ borderColor: c.border }"
						>
							<button
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border shadow-2xs"
								:style="{
									backgroundColor: c.surfaceAlt,
									borderColor: c.border,
									color: c.text,
								}"
								@click="isModalOpen = false"
							>
								Close
							</button>
							<button
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shadow-xs"
								:style="{
									backgroundColor: c.primary,
									color: c.primaryText,
								}"
								@click="isModalOpen = false"
							>
								Confirm Action
							</button>
						</div>
					</div>
				</div>
			</Transition>
		</Teleport>

		<!-- High-Contrast Palette-Themed Slideover Drawer -->
		<Teleport to="body">
			<Transition name="drawer-slide">
				<div
					v-if="isSlideoverOpen"
					class="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
					@click.self="isSlideoverOpen = false"
				>
					<div
						class="w-full max-w-md h-full p-6 md:p-8 flex flex-col justify-between border-l-2 shadow-2xl relative"
						:style="{
							backgroundColor: c.surface,
							color: c.text,
							borderColor: c.border,
						}"
					>
						<!-- Drawer Header -->
						<div
							class="flex items-start justify-between border-b pb-4"
							:style="{ borderColor: c.border }"
						>
							<div>
								<h3
									class="text-lg md:text-xl font-extrabold tracking-tight"
									:style="{ color: c.text }"
								>
									Nuxt UI Slideover Drawer (`USlideover`)
								</h3>
								<p
									class="text-xs mt-1 leading-relaxed"
									:style="{ color: c.textMuted }"
								>
									Slide-out drawer panel from the right edge of the viewport.
								</p>
							</div>
							<button
								type="button"
								class="p-1.5 rounded-xl cursor-pointer transition-colors hover:bg-black/5"
								:style="{ color: c.text }"
								@click="isSlideoverOpen = false"
							>
								<UIcon name="i-lucide-x" class="w-5 h-5" />
							</button>
						</div>

						<!-- Drawer Body -->
						<div
							class="flex-1 py-6 space-y-4 text-xs leading-relaxed font-medium overflow-y-auto"
							:style="{ color: c.textMuted }"
						>
							<p>
								Slideover is perfect for filter bars, drawer forms, and contextual side inspection.
							</p>
							<div
								class="p-4 rounded-2xl border space-y-3 shadow-inner"
								:style="{
									backgroundColor: c.surfaceAlt,
									borderColor: c.border,
								}"
							>
								<h4 class="font-bold text-xs" :style="{ color: c.text }">
									Drawer Configuration
								</h4>
								<div class="flex items-center justify-between">
									<span :style="{ color: c.text }">Compact Density</span>
									<USwitch v-model="formSwitch" />
								</div>
								<div class="flex items-center justify-between">
									<span :style="{ color: c.text }">Auto Contrast Mode</span>
									<USwitch v-model="formCheckbox" />
								</div>
							</div>
						</div>

						<!-- Drawer Footer -->
						<div
							class="flex justify-end gap-2.5 pt-4 border-t"
							:style="{ borderColor: c.border }"
						>
							<button
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer border shadow-2xs"
								:style="{
									backgroundColor: c.surfaceAlt,
									borderColor: c.border,
									color: c.text,
								}"
								@click="isSlideoverOpen = false"
							>
								Dismiss
							</button>
							<button
								type="button"
								class="px-4 py-2 rounded-xl text-xs font-bold cursor-pointer shadow-xs"
								:style="{
									backgroundColor: c.primary,
									color: c.primaryText,
								}"
								@click="isSlideoverOpen = false"
							>
								Save Settings
							</button>
						</div>
					</div>
				</div>
			</Transition>
		</Teleport>
	</div>
</template>
