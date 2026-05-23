<template>
  <div>
    <h2>About Us</h2>

    <p>
      The application supports:
    </p>

    <ul>
      <li>Adding tasks</li>
      <li>Deleting tasks</li>
      <li>Completing tasks</li>
      <li>Viewing tasks by id</li>
    </ul>
  </div>
</template>

<script setup>
</script>

<style scoped>
div {
  max-width: 700px;
  margin: 40px auto;
  padding: 30px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

h2 {
  font-size: 32px;
  margin-bottom: 10px;
  color: #42b883;
}

p {
  font-size: 18px;
  margin-bottom: 20px;
  color: #444;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  position: relative;
  padding: 12px 14px 12px 36px;
  margin-bottom: 10px;
  background: #f6f7f9;
  border-radius: 10px;
  font-size: 16px;
  color: #333;
  transition: 0.2s ease;
}

li:hover {
  background: #e9f7f1;
  transform: translateX(4px);
}

li::before {
  content: "✔";
  position: absolute;
  left: 12px;
  color: #42b883;
  font-weight: bold;
}
</style>
