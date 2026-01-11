<template>
  <nav>
    <ul>
      <li><router-link to="/">Home</router-link></li>
      <li><router-link to="/about">About Us</router-link></li>  
      <li><router-link to="/toggleComponent">Toggle Component</router-link></li>   
      <li><router-link to="/countryDetails">Country Details</router-link></li>
    </ul>
  </nav>
  <router-view/>
  <hr/>
  <div class="notes-app" style="display: none;">
    <h3>Manage your notes here</h3>
    <div class="input-conteiner">
      <input class="note-input" type="text" v-model="newNote" placeholder="Enter your note"/>
      <button @click="addNote">Add</button>
    </div>
    <NotesTable v-for="note in notes" :key="note.id" :note="note" @delete="deleteNote" @edit="editNote"/>
    <hr/>
    <button @click.once="clickAnchor">I will trigger only once</button>
    <hr/>
    <DataStructures v-cloak/>
    <hr/>
    <ButtonCounter buttonLabel="First Counter"/>
    <ButtonCounter buttonLabel="Second Counter"/>
    <hr/>
    <ArrayOps/>
    <hr/>
    <TaskItem task="Learn Vue Js" index="1"/>
    <TaskItem task="Learn React Js" index="2"/>
    <TaskItem task="Learn Angular Js" index="3"/>
    <TaskItem task="Learn Node Js" index="4"/>
    <TaskItem task="Learn Next Js" index="5"/>
  </div>
</template>

<script>
import ArrayOps from './components/ArrayOps.vue';
import ButtonCounter from './components/ButtonCounter.vue';
import DataStructures from './components/DataStructures.vue';
import NotesTable from './components/NotesTable.vue';
import TaskItem from './components/TaskItem.vue';

//import HelloWorld from './components/HelloWorld.vue'
//import MessageLength from './components/MessageLength.vue'
export default {
  name: 'App',
  components: {
    //HelloWorld,
    //MessageLength,
    NotesTable,
    DataStructures, 
    ButtonCounter,
    ArrayOps,
    TaskItem
  },
  data() {
    return {
      newNote: "",
      notes:[],
      nextNoteId: 1
    }
  },
  methods: {
    clickAnchor() {
      alert("Anchor clicked!");
    },
   addNote() {
     if(this.newNote.trim() === "") return;
     this.notes.push(
      {
        id: this.nextNoteId++,
        text: this.newNote
      }
     )
     this.newNote = "";
   },
   deleteNote(id) {
     this.notes = this.notes.filter(note => note.id !== id);
   },
   editNote(id) {
     const noteToEdit = this.notes.find(note => note.id === id);
     this.newNote = noteToEdit.text;
     const newText = prompt("Edit your note:", noteToEdit.text);
     if (newText !== null && newText.trim() !== "") {
       noteToEdit.text = newText;
     }
    }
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
.notes-app {
    display: block;
    max-width: 50rem;
    margin: 0 auto;
}
.input-conteiner {
  display: flex;
  gap: 1rem;
  justify-content: center;
}
[v-cloak] {
  display: none;
}
</style>
