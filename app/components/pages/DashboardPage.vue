<script setup lang="ts">
	import { computed } from 'vue'
	import { usePaletteStore } from '~/stores/palette'

	const paletteStore = usePaletteStore()
	const c = computed(() => paletteStore.resolvedColors)

	const stats = [
		{
			label: 'Total Views',
			value: '24,521',
			change: '+12.5%',
			up: true,
			icon: 'i-lucide-eye',
		},
		{
			label: 'Palettes Used',
			value: '1,284',
			change: '+8.2%',
			up: true,
			icon: 'i-lucide-palette',
		},
		{
			label: 'Active Users',
			value: '573',
			change: '+23.1%',
			up: true,
			icon: 'i-lucide-users',
		},
		{
			label: 'Engagement',
			value: '68.4%',
			change: '-2.3%',
			up: false,
			icon: 'i-lucide-trending-up',
		},
	]

	const recentItems = [
		{ name: 'Ocean Breeze', user: 'Sarah D.', status: 'Published', date: '2h ago' },
		{ name: 'Sunset Glow', user: 'Alex M.', status: 'Draft', date: '5h ago' },
		{ name: 'Forest Walk', user: 'Maya C.', status: 'Published', date: '1d ago' },
		{ name: 'Berry Bliss', user: 'Liam B.', status: 'Review', date: '2d ago' },
		{ name: 'Calm Morning', user: 'Nina S.', status: 'Published', date: '3d ago' },
	]

	const activity = [
		{ action: 'created palette', target: 'Midnight Spark', time: '10 min ago' },
		{ action: 'shared palette', target: 'Ocean Breeze', time: '25 min ago' },
		{ action: 'updated colors in', target: 'Berry Bliss', time: '1 hour ago' },
		{ action: 'duplicated', target: 'Sunset Glow', time: '2 hours ago' },
		{ action: 'exported', target: 'Forest Walk', time: '5 hours ago' },
	]

	const weeklyUsage = [
		{ day: 'Mon', value: 65 },
		{ day: 'Tue', value: 45 },
		{ day: 'Wed', value: 80 },
		{ day: 'Thu', value: 55 },
		{ day: 'Fri', value: 90 },
		{ day: 'Sat', value: 35 },
		{ day: 'Sun', value: 70 },
	]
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
			<div class="max-w-5xl mx-auto">
				<h1
					class="text-2xl md:text-3xl font-extrabold mb-1 tracking-tight"
					:style="{ color: c.text }"
				>
					Dashboard
				</h1>
				<p
					class="text-sm font-normal"
					:style="{ color: c.textMuted }"
				>
					Overview of palette usage and activity
				</p>
			</div>
		</section>

		<!-- Content Grid -->
		<section class="px-6 py-6 md:px-12 flex-1">
			<div class="max-w-5xl mx-auto space-y-6">
				<!-- Stat Cards -->
				<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
					<div
						v-for="(stat, idx) in stats"
						:key="idx"
						class="rounded-2xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<div class="flex items-center justify-between mb-2">
							<div
								class="w-8 h-8 rounded-xl flex items-center justify-center"
								:style="{ backgroundColor: c.primary + '18' }"
							>
								<UIcon
									:name="stat.icon"
									class="w-4 h-4"
									:style="{ color: c.primary }"
								/>
							</div>
							<span
								class="flex items-center gap-0.5 text-[10px] font-semibold"
								:style="{ color: stat.up ? '#27AE60' : '#E74C3C' }"
							>
								<UIcon
									:name="stat.up ? 'i-lucide-arrow-up-right' : 'i-lucide-arrow-down-right'"
									class="w-3 h-3"
								/>
								{{ stat.change }}
							</span>
						</div>

						<div
							class="text-xl font-bold tracking-tight"
							:style="{ color: c.text }"
						>
							{{ stat.value }}
						</div>
						<div
							class="text-[10px] font-medium"
							:style="{ color: c.textMuted }"
						>
							{{ stat.label }}
						</div>
					</div>
				</div>

				<!-- Main Dashboard Sections -->
				<div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
					<!-- Recent Palettes Table -->
					<div
						class="lg:col-span-3 rounded-2xl border overflow-hidden shadow-sm"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<div
							class="px-5 py-3 border-b flex items-center justify-between"
							:style="{ borderColor: c.border }"
						>
							<h2
								class="text-sm font-bold"
								:style="{ color: c.text }"
							>
								Recent Palettes
							</h2>
							<UBadge
								variant="subtle"
								size="xs"
								:style="{
									backgroundColor: c.primary + '18',
									color: c.primary,
								}"
							>
								5 items
							</UBadge>
						</div>

						<div class="overflow-x-auto">
							<table class="w-full text-left">
								<thead>
									<tr :style="{ borderBottom: `1px solid ${c.border}` }">
										<th
											v-for="h in ['Name', 'User', 'Status', 'Date']"
											:key="h"
											class="text-[10px] font-bold uppercase tracking-wider px-5 py-2.5"
											:style="{ color: c.textMuted }"
										>
											{{ h }}
										</th>
									</tr>
								</thead>
								<tbody>
									<tr
										v-for="(item, idx) in recentItems"
										:key="idx"
										:style="{
											borderBottom:
												idx < recentItems.length - 1
													? `1px solid ${c.border}`
													: 'none',
										}"
									>
										<td
											class="px-5 py-3 text-xs font-semibold"
											:style="{ color: c.text }"
										>
											{{ item.name }}
										</td>
										<td
											class="px-5 py-3 text-xs"
											:style="{ color: c.textMuted }"
										>
											{{ item.user }}
										</td>
										<td class="px-5 py-3">
											<span
												class="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold"
												:style="{
													backgroundColor:
														item.status === 'Published'
															? c.accent + '20'
															: item.status === 'Draft'
																? c.textMuted + '20'
																: c.primary + '20',
													color:
														item.status === 'Published'
															? c.accent
															: item.status === 'Draft'
																? c.textMuted
																: c.primary,
												}"
											>
												{{ item.status }}
											</span>
										</td>
										<td
											class="px-5 py-3 text-xs"
											:style="{ color: c.textMuted }"
										>
											{{ item.date }}
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</div>

					<!-- Activity Feed -->
					<div
						class="lg:col-span-2 rounded-2xl border p-5 shadow-sm"
						:style="{
							backgroundColor: c.surface,
							borderColor: c.border,
						}"
					>
						<h2
							class="text-sm font-bold mb-4"
							:style="{ color: c.text }"
						>
							Activity
						</h2>

						<div class="space-y-3.5">
							<div
								v-for="(act, idx) in activity"
								:key="idx"
								class="flex items-start gap-2.5"
							>
								<div
									class="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
									:style="{ backgroundColor: c.primary }"
								/>
								<div class="flex-1 min-w-0">
									<p
										class="text-xs leading-relaxed"
										:style="{ color: c.text }"
									>
										<span :style="{ color: c.textMuted }">{{ act.action }}</span>
										{{ ' ' }}
										<span class="font-semibold">{{ act.target }}</span>
									</p>
									<span
										class="text-[10px]"
										:style="{ color: c.textMuted }"
									>
										{{ act.time }}
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				<!-- Usage Bar Chart Mockup -->
				<div
					class="rounded-2xl border p-5 shadow-sm"
					:style="{
						backgroundColor: c.surface,
						borderColor: c.border,
					}"
				>
					<h2
						class="text-sm font-bold mb-4"
						:style="{ color: c.text }"
					>
						Weekly Usage
					</h2>

					<div class="flex items-end gap-2.5 h-32 pt-4">
						<div
							v-for="(bar, idx) in weeklyUsage"
							:key="idx"
							class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
						>
							<div
								class="w-full rounded-t-lg transition-all duration-300 hover:opacity-80"
								:style="{
									height: `${bar.value}%`,
									backgroundColor: idx === 4 ? c.primary : c.primary + '40',
								}"
							/>
							<span
								class="text-[9px] font-semibold"
								:style="{ color: c.textMuted }"
							>
								{{ bar.day }}
							</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	</div>
</template>
