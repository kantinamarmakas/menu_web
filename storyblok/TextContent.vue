<template>
	<div v-editable="block" class="w-full">
		<p
			class="text-xl italic font-primary text-primary font-medium mb-1"
			:class="_titleAlignment"
			v-text="block?.title"
		/>
		<p class="text-gray-600 text-[14px] sm:text-[16px]" :class="_bodyAlignment" v-text="block?.body" />
	</div>
</template>
<script lang="ts" setup>
const props = defineProps({
	block: {
		type: Object,
	},
});
// text-left text-right
const _titleAlignment = computed(() => props.block?.titleAlignment ?? 'text-center');
const _bodyAlignment = computed(() => props.block?.bodyAlignment ?? 'text-center');
</script>
