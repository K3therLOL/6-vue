<template>
  <div class="container">
    <header class="header">
      <h1>Todo List</h1>

      <nav>
          <RouterLink to="/">Todo List</RouterLink>
          <RouterLink to="/add">Add Todo</RouterLink>
          <RouterLink to="/about">About Us</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<script setup>
</script>
