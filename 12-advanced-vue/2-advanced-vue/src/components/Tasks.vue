<template>
    <div class="app-container">
        <main class="content">
            <h1>ToDo List</h1>
            <div class="input-group">
                <input 
                v-model="newTaskText" 
                @keyup.enter="addTask"
                type="text" 
                placeholder="New Task"
                class="main-input"
                />
                <button @click="addTask" class="btn-add">Add</button>
            </div>

            <div class="tasks-card">
                <div v-if="tasks.length === 0" class="empty-state">
                    No tasks yet. Add one!
                </div>

                <div 
                    v-for="task in tasks" 
                    :key="task.id" 
                    class="task-item"
                    >
                    <div class="task-left">
                        <input 
                        type="checkbox" 
                        v-model="task.completed" 
                        class="checkbox"
                        />
                        <span :class="{ 'completed-text': task.completed }">
                            {{ task.text }}
                        </span>
                    </div>
                    <button @click="removeTask(task.id)" class="del-btn" :disabled="isLoading">🗑</button>
                </div>
            </div>
        </main>
    </div>
</template>

<script setup>
    import { ref, onMounted, watch } from 'vue';

    const tasks = ref([]);
    const newTaskText = ref('');

    onMounted(() => {
      const savedTasks = localStorage.getItem('my-todo-tasks');
      if (savedTasks) {
        tasks.value = JSON.parse(savedTasks);
      }
    });

    watch(tasks, (newTasks) => {
      localStorage.setItem('my-todo-tasks', JSON.stringify(newTasks));
    }, { deep: true });

    const addTask = () => {
      const text = newTaskText.value.trim();
      if (text) {
        tasks.value.push({
          id: Date.now(),
          text: text,
          completed: false
        });
        newTaskText.value = '';
      }
    };

    const removeTask = (id) => {
      tasks.value = tasks.value.filter(task => task.id !== id);
    };
</script>

<style scoped src="./components.css"></style>
