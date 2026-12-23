<template>
	<div v-editable="block">
		<StoryblokBlock v-for="blk in block?.body" :key="blk._uid" :block="blk" />
	</div>
</template>
<script setup>
defineProps({ block: Object });
</script>
