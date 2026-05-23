<script setup>
import { ref, computed } from "vue"

const email = ref("")
const password = ref("")
const isAgreed = ref(false)

const isEmailValid = computed(() => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
})

const isPasswordValid = computed(() => {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/
    .test(password.value)
})

const isFormValid = computed(() => {
  return (
    isEmailValid.value &&
    isPasswordValid.value &&
    isAgreed.value
  )
})

const handleSubmit = () => {
  if (!isFormValid.value) return

  alert("Successful registration!")
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="form">
    <input
      v-model="email"
      type="email"
      placeholder="Email"
      :class="{
        valid: email && isEmailValid,
        invalid: email && !isEmailValid
      }"
    />

    <input
        v-model="password"
        type="password"
        placeholder="Password"
        :class="{
        valid: password && isPasswordValid,
        invalid: password && !isPasswordValid
        }"
    />

    <label class="checkbox">
      <input
        v-model="isAgreed"
        type="checkbox"
      />
      I agree with license agreement
    </label>

    <button type="submit" :disabled="!isFormValid">
      Register
    </button>
  </form>
</template>

<style scoped src="./style.css" />
