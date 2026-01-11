<template>
  <div class="task">
    <span>{{ index }}. </span><a href="#">{{ task }}</a>
  </div>
</template>

<script>
export default {
  name: 'TaskItem',
 props: ['task', 'index']
};
</script>

<style scoped>
.task {
  padding: 20px;
}

.task-item {
  display: flex;
  align-items: center;
  margin: 10px 0;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.task-item span {
  flex: 1;
  margin-left: 10px;
}

.task-item span.completed {
  text-decoration: line-through;
  color: #888;
}

.task-item button {
  margin-left: 10px;
}

input[type="text"] {
  margin-top: 10px;
  padding: 8px;
  width: 200px;
}
</style>