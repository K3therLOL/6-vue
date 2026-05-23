<script setup>
import { ref, computed } from "vue"

const email = ref("")
const password = ref("")
const isAgreed = ref(false)

const isEmailValid = computed(() => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
})

/* критерии пароля */
const hasMinLength = computed(() => password.value.length >= 8)

const hasNumber = computed(() => {
  return /\d/.test(password.value)
})

const hasLowerCase = computed(() => {
  return /[a-z]/.test(password.value)
})

const hasUpperCase = computed(() => {
  return /[A-Z]/.test(password.value)
})

const hasSpecialSymbol = computed(() => {
  return /[\W_]/.test(password.value)
})

const isPasswordValid = computed(() => {
  return (
    hasMinLength.value &&
    hasNumber.value &&
    hasLowerCase.value &&
    hasUpperCase.value &&
    hasSpecialSymbol.value
  )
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

    <div class="password-block">
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        :class="{
          valid: password && isPasswordValid,
          invalid: password && !isPasswordValid
        }"
      />

      <ul class="password-rules">
        <li :class="hasMinLength ? 'success' : 'error'">
          Длина не менее 8
        </li>

        <li :class="hasNumber ? 'success' : 'error'">
          Цифры
        </li>

        <li :class="hasLowerCase ? 'success' : 'error'">
          Буквы нижнего регистра
        </li>

        <li :class="hasUpperCase ? 'success' : 'error'">
          Буквы верхнего регистра
        </li>

        <li :class="hasSpecialSymbol ? 'success' : 'error'">
          Спецсимволы
        </li>
      </ul>
    </div>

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
