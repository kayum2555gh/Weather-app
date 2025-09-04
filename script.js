const inputBox =document.querySelector('.input-box');
const searchBtn= document.getElementById('searchBtn');
const weather_img = document.querySelector('.weather-img');
const temperature = document.querySelector('.temperature')
const description = document.querySelector('.description')
const humidity =document.getElementById('humidity')
const wind_speed =document.getElementById('wind-speed')


async function checkWeather(city){
    const api_key="9635eba2c947c771cb03d6eedd44fef0";
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;

    const weather_data= await fetch(`${url}`).then(response => response.json());
    console.log(weather_data);
    

    if(weather_data.cod ==='404'){
        
        
        weather_img.src='/assets/404.png';
        // weather_img.style.width="80%"
        temperature.innerHTML=`${0}°C`;
        description.innerHTML=`Sorry,Location Not Found!!`;
        humidity.innerHTML=`${0}%`;
        wind_speed.innerHTML=`${0}Km/H`
        
    }  


    temperature.innerHTML=`${Math.round(weather_data.main.temp-273.15)}°C`;

    description.innerHTML=`${weather_data.weather[0].description}`;

    humidity.innerHTML=`${weather_data.main.humidity}%`;
    wind_speed.innerHTML=`${weather_data.wind.speed}Km/H`;


    switch(weather_data.weather[0].main){
        case 'Cloud':
            weather_img.src='/assets/cloud.png'
            break;
        case 'Clear':
            weather_img.src='/assets/clear.png'
            break;
        case 'Mist':
            weather_img.src='/assets/mist.png'
            break;
        case 'Snow':
            weather_img.src='/assets/snow.png'
            break;
        case 'Rain':
            weather_img.src='/assets/rain.png'
            break;
            
    }


    // console.log(weather_data);

}
  

// what is fault in this code
// searchBtn.addEventListener('click',()=>{
//     checkWeather(inputBox.value);
// });
