<template>
  <div class="home-page">
    <h1>Welcome to the Home Page</h1>
    <p>This is the home page of our Vue application.</p>
    <MessageLength/>
  </div>
</template>

<script>
import MessageLength from './MessageLength.vue'
export default {
  name: 'HomePage',
  components: {
    MessageLength
  }
};
</script>

<style scoped>
.home-page {
  text-align: center;
  margin-top: 20px;
}
</style>