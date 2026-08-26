<script setup lang="ts">
	import { ref, computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'
	import { usePageStore } from '~/stores/page'

	const paletteStore = usePaletteStore()
	const pageStore = usePageStore()

	const c = computed(() => paletteStore.resolvedColors)

	const isRegister = ref(false)
	const showPassword = ref(false)
	const rememberMe = ref(false)

	const name = ref('')
	const email = ref('')
	const password = ref('')
</script>

<template>
	<div
		class="min-h-[80vh] flex items-center justify-center px-6 py-12 transition-colors"
		:style="{ backgroundColor: c.background }"
	>
		<div class="w-full max-w-md">
			<!-- Auth Card -->
			<div
				class="rounded-2xl border p-6 md:p-8 shadow-sm transition-all"
				:style="{
					backgroundColor: c.surface,
					borderColor: c.border,
				}"
			>
				<!-- Header / Brand -->
				<div class="text-center mb-6">
					<div
						class="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center text-2xl shadow-sm"
						:style="{
							backgroundColor: c.primary,
							color: c.primaryText,
						}"
					>
						🎨
					</div>
					<h1
						class="text-xl font-bold mb-1 tracking-tight"
						:style="{ color: c.text }"
					>
						{{ isRegister ? 'Create Account' : 'Welcome Back' }}
					</h1>
					<p
						class="text-xs font-normal"
						:style="{ color: c.textMuted }"
					>
						{{
							isRegister
								? 'Sign up to customize and save your palettes'
								: 'Sign in to your HueWarna account'
						}}
					</p>
				</div>

				<!-- GitHub OAuth Button -->
				<button
					type="button"
					class="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border mb-4 transition-all duration-200 hover:scale-[1.01] cursor-pointer"
					:style="{
						borderColor: c.border,
						color: c.text,
						backgroundColor: c.surfaceAlt,
					}"
				>
					<UIcon
						name="i-lucide-github"
						class="w-4 h-4"
					/>
					Continue with GitHub
				</button>

				<!-- Divider -->
				<div class="flex items-center gap-3 mb-4">
					<div
						class="flex-1 h-px"
						:style="{ backgroundColor: c.border }"
					/>
					<span
						class="text-[10px] uppercase font-bold tracking-wider"
						:style="{ color: c.textMuted }"
					>
						or
					</span>
					<div
						class="flex-1 h-px"
						:style="{ backgroundColor: c.border }"
					/>
				</div>

				<!-- Form Inputs -->
				<form
					class="space-y-3.5"
					@submit.prevent
				>
					<div v-if="isRegister">
						<label
							class="text-xs font-semibold mb-1.5 block"
							:style="{ color: c.text }"
						>
							Full Name
						</label>
						<div class="relative">
							<UIcon
								name="i-lucide-user"
								class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
								:style="{ color: c.textMuted }"
							/>
							<input
								v-model="name"
								type="text"
								placeholder="Jane Doe"
								class="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>
					</div>

					<div>
						<label
							class="text-xs font-semibold mb-1.5 block"
							:style="{ color: c.text }"
						>
							Email Address
						</label>
						<div class="relative">
							<UIcon
								name="i-lucide-mail"
								class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
								:style="{ color: c.textMuted }"
							/>
							<input
								v-model="email"
								type="email"
								placeholder="you@example.com"
								class="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
						</div>
					</div>

					<div>
						<label
							class="text-xs font-semibold mb-1.5 block"
							:style="{ color: c.text }"
						>
							Password
						</label>
						<div class="relative">
							<UIcon
								name="i-lucide-lock"
								class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
								:style="{ color: c.textMuted }"
							/>
							<input
								v-model="password"
								:type="showPassword ? 'text' : 'password'"
								placeholder="••••••••"
								class="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm outline-none transition-all"
								:style="{
									backgroundColor: c.surfaceAlt,
									border: `1px solid ${c.border}`,
									color: c.text,
								}"
							/>
							<button
								type="button"
								class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-0.5"
								:style="{ color: c.textMuted }"
								@click="showPassword = !showPassword"
							>
								<UIcon
									:name="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
									class="w-4 h-4"
								/>
							</button>
						</div>
					</div>

					<div
						v-if="!isRegister"
						class="flex items-center justify-between pt-1"
					>
						<label
							class="flex items-center gap-2 text-xs cursor-pointer select-none"
							:style="{ color: c.textMuted }"
						>
							<input
								v-model="rememberMe"
								type="checkbox"
								class="rounded cursor-pointer"
							/>
							Remember me
						</label>
						<a
							href="#"
							class="text-xs font-semibold hover:underline"
							:style="{ color: c.primary }"
						>
							Forgot password?
						</a>
					</div>

					<button
						type="submit"
						class="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-1.5 transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-sm cursor-pointer mt-2"
						:style="{
							backgroundColor: c.primary,
							color: c.primaryText,
						}"
					>
						{{ isRegister ? 'Create Account' : 'Sign In' }}
						<UIcon
							name="i-lucide-arrow-right"
							class="w-4 h-4"
						/>
					</button>
				</form>

				<!-- Toggle Register/Login -->
				<p
					class="text-center text-xs mt-5"
					:style="{ color: c.textMuted }"
				>
					{{
						isRegister
							? 'Already have an account?'
							: "Don't have an account?"
					}}
					<button
						type="button"
						class="font-semibold underline ml-1 cursor-pointer"
						:style="{ color: c.primary }"
						@click="isRegister = !isRegister"
					>
						{{ isRegister ? 'Sign In' : 'Sign Up' }}
					</button>
				</p>
			</div>

			<p
				class="text-center text-[10px] mt-4"
				:style="{ color: c.textMuted }"
			>
				This is a UI demo in Nuxt UI — no real authentication is performed.
			</p>
		</div>
	</div>
</template>
