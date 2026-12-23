<template>
	<div v-editable="block" class="my-6 text-center">
		<h3 class="text-xl font-primary tracking-widest text-center" v-text="block?.name?.toUpperCase()" />
		<StoryblokBlock v-for="blk in block.bloks" :key="blk._uid" :block="blk" />
	</div>
</template>
<script setup lang="ts">
type Props = {
	block: {
		editable: boolean;
		bloks: any[];
	};
};
defineProps<Props>();
</script>
