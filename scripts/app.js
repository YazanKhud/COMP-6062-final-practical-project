//app1: Random User Module
const app1 = Vue.createApp({
    // Define the data for the app
    data() {
        return {
            user: null

        };
    },
    //created
    created(){
        this.getUserData();
    },
    // Define the methods for the app
    methods: {
        getUserData(){
            fetch('https://comp6062.liamstewart.ca/random-user-data')
            .then(response => {
                if(response.ok){
                    return response.json();
                }
                else{
                    console.log('error fetching user Data')
                }
            })
            .then(userData => {
                console.log("user Data Fetched");
                this.user = userData;
            })
            .catch(error =>{
                console.log('Total Failure')
            })
        }
    }
});

//app2 Weather Module
const app2 = Vue.createApp({
    // Define the data for the app
    data() {
        return {
            weather:{
                //default city is London
                cityName: "London",
                provinceName: "Ontario",
                countryName: "Canada",
                temp: null,
                wind: null,
                desc: null
            },
            //user input data this is only so that at page load the inputs are empty and do not contain the default values
            userInput:{
                cityName: null,
                provinceName: null,
                countryName: null,
            },
            weatherTitle: null
        };
    },
    //created
    created(){
        this.getWeatherData();
    },
    // Define the methods for the app
    methods: {
        getWeatherData(){
            //returns right side if left side is null
            const city = this.userInput.cityName ?? this.weather.cityName;
            const province = this.userInput.provinceName ?? this.weather.provinceName;
            const country = this.userInput.countryName ?? this.weather.countryName;
            const apiUrl = 'https://comp6062.liamstewart.ca/weather-data';
            fetch(`${apiUrl}?city=${city}&province=${province}&country=${country}`)
            .then(response => {
                if(response.ok){
                    return response.json();
                }
                else{
                    console.log('error fetching weather Data')
                }
            })
            .then(weatherData => {
                console.log(weatherData);
                this.weather.temp = weatherData.weather_data.temperature;
                this.weather.wind = weatherData.weather_data.wind_speed;
                this.weather.desc = weatherData.weather_data.weather_description;
                this.weatherTitle = `Current Weather in ${weatherData.weather_data.location.city}`
            })
            .catch(error =>{
                console.log('Weather Total Failure')
            })
        }
    }
});
//app3: Dictionary Module
const app3 = Vue.createApp({
    // Define the data for the app
    data() {
        return {
            userWordInput: null,
            wordData:{
                word: null,
                phonetic: null,
                definition: null,
                title: null
        }
        };

    },
    // Define the methods for the app
    methods: {
        getWordData(){
            fetch(`https://comp6062.liamstewart.ca/api/define?word=${this.userWordInput}`)
            .then(response =>{
                if(response.ok){
                    return response.json();
                }
                else
                    console.log("error fetching word definition");
            })
            .then(wordDef =>{
                this.wordData.title = `Definition of ${wordDef.word}`;
                this.wordData.word = `Word: ${wordDef.word}`;
                this.wordData.phonetic = `Phonetic: ${wordDef.phonetic}`;
                this.wordData.definition = `Definition: ${wordDef.definition}`;
            })
            .catch(error =>{
                console.log("Dictionary Total Failure");
            })

        }
    }
});
// Mount the Vue app to the DOM, for some reason mounting app1 at the end was the only way I got app2 and app3 to work properly. An insight on that would be helpful
app2.mount('#app2');
app3.mount('#app3');
app1.mount('#app1');



