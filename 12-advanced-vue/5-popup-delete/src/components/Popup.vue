<template>
    <Teleport to="body">
    <div v-if="show" class="popup-overlay" @click.self="$emit('close')">
        <div class="popup-content">
            <slot />
        </div>
    </div>
    </Teleport>
</template>

<script setup>
    defineProps({
  show: Boolean
});

defineEmits(['close']);
</script>

<style scoped src="./popup-style.css" />
