<template>
    <!-- Teleport перемещает содержимое в конец body, чтобы избежать проблем с z-index -->
    <Teleport to="body">
    <div v-if="show" class="popup-overlay" @click.self="$emit('close')">
        <div class="popup-content">
            <!-- Кнопка закрытия -->
            <button class="close-btn" @click="$emit('close')">&times;</button>

            <!-- Сюда попадет всё, что передано между <Popup> и </Popup> -->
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

<style scoped>
.popup-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
}

.popup-content {
    background: white;
    padding: 30px;
    border-radius: 8px;
    position: relative;
    min-width: 300px;
    max-width: 90%;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.close-btn {
    position: absolute;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #999;
}

.close-btn:hover {
    color: #333;
}
</style>

