<script setup>
    import { ref, computed } from "vue"

    const email = ref("")
    const password = ref("")

    const isEmailValid = computed(() => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
    })

    const isPasswordValid = computed(() => {
      return password.value.length >= 8
    })

    const isFormValid = computed(() => {
      return isEmailValid.value && isPasswordValid.value
    })

    const handleSubmit = () => {
      alert("Successful registration!")
    }
</script>

<template>
    <form @submit.prevent="handleSubmit" class="form">
        <input
        v-model="email"
        type="email"
        placeholder="Email"
        />

        <input
        v-model="password"
        type="password"
        placeholder="Password"
        />

        <button type="submit" :disabled="!isFormValid">
            Register
        </button>
    </form>
</template>

<style scoped src="./style.css" />
