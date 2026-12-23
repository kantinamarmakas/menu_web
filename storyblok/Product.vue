<template>
	<div
		v-editable="block"
		v-if="block?.active"
		class="product flex justify-between items-center gap-8 my-3 sm:my-4"
	>
		<div class="text-left">
			<div>
				<h4 class="text-xl inline italic font-primary text-primary font-medium" v-text="block?.name" />
				<Icon v-if="block?.vegan" name="lucide:vegan" class="text-green-600 inline-block mb-[3px] ml-1" />
				<Icon v-if="block?.seafood" name="carbon:fish" class="text-blue-700 inline-block mb-[3px] ml-1" />
				<Icon
					v-if="block?.frozen"
					name="game-icons:frozen-orb"
					class="text-blue-600 inline-block mb-[3px] ml-1"
				/>
			</div>
			<p
				v-if="block?.description"
				class="text-gray-600 text-[14px] sm:text-[16px]"
				v-text="block?.description"
			/>
		</div>
		<p
			v-if="block?.price"
			class="flex-shrink-0 text-primary font-primary text-[17px]"
			v-text="block?.price + ' €'"
		/>
	</div>
</template>
<script setup lang="ts">
defineProps({ block: Object });
</script>
