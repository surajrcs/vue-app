<template>
  <div>
    <h1>Country Details</h1>
    <!-- Add your country details content here -->
     <h2>This place shows details of zipcode  600 028 from API</h2>
        <input type="text" v-model="input.zipcode" placeholder="Enter Zipcode" />
        <button @click="getLocationDetails()">Get Location Details</button>
        <div v-if="countryDetails">
            <span>{{ countryDetails.country }}</span>
            <span v-if="countryDetails['country abbreviation']">({{ countryDetails["country abbreviation"] }})</span>
            <span v-if="countryDetails['post code']">- {{ countryDetails["post code"] }}</span>
        </div>
        <div>
            <h4>Place Details</h4>
            <ul class="place-details" v-if="countryDetails.places">
                <li v-for="place in countryDetails.places" :key="place['place name']">
                    <span>{{ place['place name'] }}</span>
                    <span>{{ place.state }}</span>
                    <span>Latitude: {{ place.latitude }}</span>
                    <span>Longitude: {{ place.longitude }}</span>   
                    <span>State: {{ place["state abbreviation"] }}</span>
                </li>
            </ul>
        </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'CountryDetails',
  props: {
    // Define props here, e.g., country: Object
  },
  mounted() {
    axios.get(`https://api.zippopotam.us/in/600028`)
      .then(response => {
        this.countryDetails = response.data;
        console.log(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the location details:", error);
      });
  },
  data() {
    return {
      input: {
        zipcode: "600028"
      },
      countryDetails: {}
    }
  },
  methods: {
    getLocationDetails() {
      axios.get(`https://api.zippopotam.us/in/${this.input.zipcode}`)
        .then(response => {
          this.countryDetails = response.data;
        })
        .catch(error => {
          console.error("There was an error fetching the location details:", error);
        });
    }
  }
}
</script>


<style scoped>
.place-details {
  list-style-type: none;
  padding: 0;
}
.place-details li {
  margin-bottom: 10px;
  display: flex;
  gap: 1rem;
  justify-content: center;
}
</style>