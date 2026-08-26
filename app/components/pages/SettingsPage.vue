<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const toast = useToast()

	const c = computed(() => paletteStore.resolvedColors)

	const fullName = ref('Jane Doe')
	const email = ref('jane@example.com')
	const username = ref('@janedesigner')
	const location = ref('San Francisco, CA')
	const bio = ref('Color enthusiast and UI designer. I love creating harmonious palettes.')

	const emailNotifications = ref(true)
	const darkModePref = ref(false)
	const autoSave = ref(true)

	function handleSave() {
		toast.add({
			title: 'Settings Saved',
			description: 'Your profile and preferences have been updated.',
			color: 'success',
		})
	}
</script>

<template>
	<div
		class="flex-1 flex flex-col transition-colors"
		:style="{ backgroundColor: c.background }"
	>
		<!-- Header Banner -->
		<section
			class="px-6 py-8 md:px-12 transition-colors"
			:style="{ backgroundColor: c.surfaceAlt }"
		>
			<div class="max-w-3xl mx-auto">
				<h1
					class="text-2xl md:text-3xl font-extrabold mb-1 tracking-tight"
					:style="{ color: c.text }"
				>
					Settings
				</h1>
				<p
					class="text-sm font-normal"
					:style="{ color: c.textMuted }"
				>
					Manage your account and preferences
				</p>
			</div>
		</section>

		<!-- Content -->
		<section class="px-6 py-6 md:px-12 flex-1">
			<div class="max-w-3xl mx-auto space-y-6">
				<!-- Profile Section -->
				<div
					class="rounded-2xl border p-5 md:p-6 shadow-sm"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="flex items-center gap-2 mb-5">
						<UIcon
							name="i-lucide-user"
							class="w-4 h-4"
							:style="{ color: c.primary }"
						/>
						<h2
							class="text-sm font-bold"
							:style="{ color: c.text }"
						>
							Profile
						</h2>
					</div>

					<!-- Avatar Card -->
					<div class="flex items-center gap-4 mb-5">
						<div
							class="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shrink-0 shadow-sm"
							:style="{
								backgroundColor: c.primary,
								color: c.primaryText,
							}"
						>
							JD
						</div>
						<div class="flex-1">
							<p
								class="text-sm font-semibold"
								:style="{ color: c.text }"
							>
								{{ fullName }}
							</p>
							<p
								class="text-xs"
								:style="{ color: c.textMuted }"
							>
								{{ email }}
							</p>
						</div>
						<button
							type="button"
							class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all hover:bg-black/5 cursor-pointer"
							:style="{
								borderColor: c.border,
								color: c.textMuted,
							}"
						>
							Change
						</button>
					</div>

					<!-- Profile Form Fields -->
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label
								class="text-xs font-semibold mb-1.5 block"
								:style="{ color: c.text }"
							>
								Full Name
							</label>
							<input
								v-model="fullName"
								type="text"
								class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>

						<div>
							<label
								class="text-xs font-semibold mb-1.5 block"
								:style="{ color: c.text }"
							>
								Email
							</label>
							<input
								v-model="email"
								type="email"
								class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>

						<div>
							<label
								class="text-xs font-semibold mb-1.5 block"
								:style="{ color: c.text }"
							>
								Username
							</label>
							<input
								v-model="username"
								type="text"
								class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>

						<div>
							<label
								class="text-xs font-semibold mb-1.5 block"
								:style="{ color: c.text }"
							>
								Location
							</label>
							<input
								v-model="location"
								type="text"
								class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>
					</div>

					<div class="mt-4">
						<label
							class="text-xs font-semibold mb-1.5 block"
							:style="{ color: c.text }"
						>
							Bio
						</label>
						<textarea
							v-model="bio"
							rows="3"
							class="w-full px-3 py-2 rounded-xl text-sm outline-none resize-none transition-all"
							:style="{
								backgroundColor: c.surfaceAlt,
								border: `1px solid ${c.border}`,
								color: c.text,
							}"
						/>
					</div>
				</div>

				<!-- Notifications Section -->
				<div
					class="rounded-2xl border p-5 md:p-6 shadow-sm"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="flex items-center gap-2 mb-5">
						<UIcon
							name="i-lucide-bell"
							class="w-4 h-4"
							:style="{ color: c.primary }"
						/>
						<h2
							class="text-sm font-bold"
							:style="{ color: c.text }"
						>
							Notifications & Interface
						</h2>
					</div>

					<div class="space-y-4">
						<div class="flex items-center justify-between">
							<div>
								<p
									class="text-sm font-semibold"
									:style="{ color: c.text }"
								>
									Email Notifications
								</p>
								<p
									class="text-xs"
									:style="{ color: c.textMuted }"
								>
									Receive updates about new palettes and features
								</p>
							</div>
							<button
								type="button"
								class="relative w-10 h-5 rounded-full transition-colors cursor-pointer"
								:style="{
									backgroundColor: emailNotifications ? c.primary : c.border,
								}"
								@click="emailNotifications = !emailNotifications"
							>
								<div
									class="absolute top-0.5 w-4 h-4 rounded-full transition-all"
									:style="{
										left: emailNotifications ? '22px' : '2px',
										backgroundColor: emailNotifications
											? c.primaryText
											: c.textMuted,
									}"
								/>
							</button>
						</div>

						<div class="flex items-center justify-between">
							<div>
								<p
									class="text-sm font-semibold"
									:style="{ color: c.text }"
								>
									Dark Mode
								</p>
								<p
									class="text-xs"
									:style="{ color: c.textMuted }"
								>
									Use dark theme for the interface
								</p>
							</div>
							<button
								type="button"
								class="relative w-10 h-5 rounded-full transition-colors cursor-pointer"
								:style="{
									backgroundColor: paletteStore.darkMode ? c.primary : c.border,
								}"
								@click="paletteStore.toggleDarkMode"
							>
								<div
									class="absolute top-0.5 w-4 h-4 rounded-full transition-all"
									:style="{
										left: paletteStore.darkMode ? '22px' : '2px',
										backgroundColor: paletteStore.darkMode
											? c.primaryText
											: c.textMuted,
									}"
								/>
							</button>
						</div>

						<div class="flex items-center justify-between">
							<div>
								<p
									class="text-sm font-semibold"
									:style="{ color: c.text }"
								>
									Auto-save
								</p>
								<p
									class="text-xs"
									:style="{ color: c.textMuted }"
								>
									Automatically save palette changes to localStorage
								</p>
							</div>
							<button
								type="button"
								class="relative w-10 h-5 rounded-full transition-colors cursor-pointer"
								:style="{
									backgroundColor: autoSave ? c.primary : c.border,
								}"
								@click="autoSave = !autoSave"
							>
								<div
									class="absolute top-0.5 w-4 h-4 rounded-full transition-all"
									:style="{
										left: autoSave ? '22px' : '2px',
										backgroundColor: autoSave ? c.primaryText : c.textMuted,
									}"
								/>
							</button>
						</div>
					</div>
				</div>

				<!-- Security Section -->
				<div
					class="rounded-2xl border p-5 md:p-6 shadow-sm"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<div class="flex items-center gap-2 mb-5">
						<UIcon
							name="i-lucide-shield"
							class="w-4 h-4"
							:style="{ color: c.primary }"
						/>
						<h2
							class="text-sm font-bold"
							:style="{ color: c.text }"
						>
							Security
						</h2>
					</div>

					<div class="space-y-4">
						<div>
							<label
								class="text-xs font-semibold mb-1.5 block"
								:style="{ color: c.text }"
							>
								Current Password
							</label>
							<input
								type="password"
								placeholder="••••••••"
								class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>

						<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
							<div>
								<label
									class="text-xs font-semibold mb-1.5 block"
									:style="{ color: c.text }"
								>
									New Password
								</label>
								<input
									type="password"
									placeholder="••••••••"
									class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
									:style="{
										backgroundColor: c.surfaceAlt,
										border: `1px solid ${c.border}`,
										color: c.text,
									}"
								/>
							</div>

							<div>
								<label
									class="text-xs font-semibold mb-1.5 block"
									:style="{ color: c.text }"
								>
									Confirm Password
								</label>
								<input
									type="password"
									placeholder="••••••••"
									class="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
									:style="{
										backgroundColor: c.surfaceAlt,
										border: `1px solid ${c.border}`,
										color: c.text,
									}"
								/>
							</div>
						</div>

						<div
							class="flex items-center justify-between p-3.5 rounded-xl"
							:style="{ backgroundColor: c.accent + '15' }"
						>
							<div class="flex items-center gap-2">
								<UIcon
									name="i-lucide-shield-check"
									class="w-4 h-4"
									:style="{ color: c.accent }"
								/>
								<span
									class="text-xs font-semibold"
									:style="{ color: c.text }"
								>
									Two-Factor Authentication
								</span>
							</div>
							<span
								class="text-[10px] font-bold px-2 py-0.5 rounded-md"
								:style="{
									backgroundColor: c.accent,
									color: c.accentText,
								}"
							>
								Enabled
							</span>
						</div>
					</div>
				</div>

				<!-- Danger Zone -->
				<div
					class="rounded-2xl border-2 p-5 md:p-6 shadow-sm"
					:style="{
						backgroundColor: c.surface,
						borderColor: '#E74C3C40',
					}"
				>
					<h2
						class="text-sm font-bold mb-2"
						:style="{ color: '#E74C3C' }"
					>
						Danger Zone
					</h2>
					<p
						class="text-xs mb-4"
						:style="{ color: c.textMuted }"
					>
						These actions are irreversible. Please be careful.
					</p>

					<div class="flex flex-wrap gap-3">
						<button
							type="button"
							class="px-4 py-2 rounded-xl text-xs font-bold border transition-all hover:bg-red-500/10 cursor-pointer"
							:style="{
								borderColor: '#E74C3C',
								color: '#E74C3C',
							}"
							@click="paletteStore.resetToDefaults"
						>
							Reset All Palettes
						</button>

						<button
							type="button"
							class="px-4 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-90 cursor-pointer"
							:style="{
								backgroundColor: '#E74C3C',
								color: '#FFFFFF',
							}"
						>
							Delete Account
						</button>
					</div>
				</div>

				<!-- Save Button -->
				<div class="flex justify-end pb-6">
					<button
						type="button"
						class="px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm cursor-pointer"
						:style="{
							backgroundColor: c.primary,
							color: c.primaryText,
						}"
						@click="handleSave"
					>
						<UIcon
							name="i-lucide-save"
							class="w-4 h-4"
						/>
						Save Changes
					</button>
				</div>
			</div>
		</section>
	</div>
</template>
