<template>
	<footer v-editable="block" class="flex flex-col items-center font-primary">
		<StoryblokBlock v-for="blk in block?.links" :key="blk?._uid" :block="blk" />
		<p class="mt-8 text-center">
			Developed with <Icon size="20" name="openmoji:red-heart" class="inline-block" /> by
			<a class="underline text-primary" target="_blank" href="https://alexandermar21.github.io/Portofolio/"
				>Alexanter Margkioni</a
			>
		</p>
	</footer>
</template>
<script lang="ts" setup>
defineProps({ block: Object });
</script>
