<template>
  <img alt="Vue logo" src="./assets/logo.png">
  <nav>
    <ul>
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/about">About Us</router-link></li>
    </ul>
  </nav>
  <router-view/>
  <MessageLength/>
</template>

<script>
//import HelloWorld from './components/HelloWorld.vue'
//import MessageLength from './components/MessageLength.vue'
export default {
  name: 'App',
  components: {
    //HelloWorld,
    //MessageLength
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
nav ul {
  list-style-type: none;
  padding: 0;
  display: flex;  
  justify-content: center;
  gap: 20px;
}
</style>
