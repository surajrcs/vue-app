<template>
    <div>
        <h1>Message Length Component</h1>
        <p>Type your message below:</p>
        <input v-model="message" placeholder="Enter your messages" />
        <p v-if="showMessageLength">Message Length: {{ messageLength }}</p>
    </div>
</template>

<script>
export default {
    name: "MessageLength",
    data() {
        return {
            message: "",
            showMessageLength: true
        };
    },
    computed: {
        messageLength() {
            return this.message.length;
        }
    }
};
</script>

<style scoped>
h1 {
    color: #333;
}

input {
    margin-top: 10px;
    padding: 5px;
    font-size: 16px;
}
</style>