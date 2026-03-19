<template>
  <div class="login-page">
    <section class="login-image-panel">
      <div class="overlay-card">
        <div class="eyebrow">Smart Agriculture Platform</div>
        <h2>Manage farmers, cooperatives, crops, and activity in one place.</h2>
        <p>
          Login opens your Vue admin dashboard with editable cooperatives, farmers,
          plans, payments, activity tracking, and a hover map view.
        </p>
      </div>
    </section>

    <section class="login-form-panel">
      <div class="logo">DIMITRA</div>
      <form class="login-card" @submit.prevent="goToDashboard">
        <h1>Welcome! Log In</h1>
        <p>Enter your credentials</p>

        <label>
          Email
          <input v-model="email" type="email" placeholder="example@email.com" />
        </label>

        <label>
          Password
          <input v-model="password" type="password" placeholder="Enter password" />
        </label>

        <div class="login-row">
          <a href="#">Forgot password?</a>
          <label class="robot-check">
            <input type="checkbox" v-model="robotCheck" />
            <span>Are you a robot?</span>
          </label>
        </div>

        <button class="primary-btn" type="submit">Login</button>
      </form>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const robotCheck = ref(false)

const goToDashboard = () => {
  router.push('/dashboard')
}
</script>
