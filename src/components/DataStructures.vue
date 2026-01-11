<template>
  <div class="data-structures">
    <h1>Data Structures Component</h1>
    <p>This is a basic Vue component for data structures.</p>
    <ol>
      <li v-for="(value, key, index) in structures" :key="key">
        {{index}}) {{ key }} : {{ value }}
      </li>
    </ol>
  </div>
</template>

<script>
export default {
  name: 'DataStructures',
  data() {
    return {
      structures: {
        Array: "This is a collection of items stored at contiguous memory locations.",
        LinkedList: "A linear data structure where each element is a separate object.",
        Stack: "A linear data structure that follows the Last In First Out (LIFO) principle.",
        Queue: "A linear data structure that follows the First In First Out (FIFO) principle.",
        Tree: "A hierarchical data structure with a root node and child nodes.",
        Graph: "A collection of nodes connected by edges."
      }
    };
  }
};
</script>

<style scoped>
.data-structures {
  padding: 20px;
}

ul {
  padding: 0;
}

li {
  margin: 10px 0;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>