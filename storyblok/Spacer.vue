<template>
	<component v-editable="block" :is="resolvedComponent" :class="{ 'mb-6': block?.bottom, 'mt-6': block?.top }" />
</template>
<script setup lang="ts">
const props = defineProps({ block: Object });
const resolvedComponent = computed(() => (props.block?.horizontal ? 'hr' : 'div'));
</script>
