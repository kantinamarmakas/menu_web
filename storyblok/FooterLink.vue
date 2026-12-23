<template>
	<div v-editable="block" class="font-secondary flex items-center py-px gap-1 text-primary text-lg">
		<Icon class="fill-primary" :name="block?.icon" />
		<a :target="block?.target" :href="block?.url">{{ block?.label }}</a>
	</div>
</template>
<script lang="ts" setup>
defineProps({ block: Object });
</script>
