<template>
  <div class="note-container">
    <p>{{ note.text }}</p>
    <button @click="editNote">Edit</button>
    <button @click="deleteNote">Delete</button>
  </div>
</template>

<script>
export default {
  props: ['note'],
  methods: {
    deleteNote() {
      this.$emit('delete', this.note.id);
    },
    editNote() {
      this.$emit('edit', this.note.id);
    }
  }
};
</script>

<style scoped>
.note-container {
    display: flex;
    padding: 1rem;
    border: 1px solid grey;
    justify-content: space-between;
    gap: 20px;
    margin-top: 20px;
}
</style>