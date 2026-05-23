<template>
  <div class="container">
    <header class="header">
      <h1>Todo List</h1>

      <nav>
        <RouterLink to="/">Task list</RouterLink>
        <RouterLink to="/add">Add task</RouterLink>
      </nav>
    </header>

    <RouterView />
  </div>
</template>

<script setup>
</script>
