const api = {
  endpoint:"https://api.openweathermap.org/data/2.5/",
  key: "fe6823026851072b56cd4c11da1b223e"
};

const input = document.querySelector("#input");

input.addEventListener("keypress", enter);

function enter(e){
  if(e.keyCode === 13){
    getInfo(input.value);
  }
};
async function getInfo(data){
 
    const res = await fetch(`${api.endpoint}weather?q=${data}&units=metric&appid=${api.key}`);
    const resReceived = await res.json();
    
    displayResult(resReceived);
}

function displayResult(resReceived){
  let city = document.querySelector("#city");
  city.textContent = `${resReceived.name}, ${resReceived.sys.country}`;

  let temperature = document.querySelector("#temperature");
  temperature.innerHTML = `${Math.round(resReceived.main.temp)}<span>°</span>`;
  
  let feelsLike = document.querySelector("#feelsLike");
  feelsLike.innerHTML = `${Math.round(resReceived.main.feels_like)}<span>°</span>`
  
  let conditions = document.querySelector("#conditions");
  conditions.textContent = `${resReceived.weather[0].main}`

  let variation = document.querySelector("#variation");
  variation.innerHTML = `Min: ${Math.round(resReceived.main.temp_min)}<span>°</span> Max: ${Math.round(resReceived.main.temp_max)}<span>°</span>`
  getOurDate();
}

function getOurDate(){
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const myDate = new Date();
  let date = document.querySelector("#date");
  date.innerHTML = `${days[myDate.getDay()]} ${myDate.getDate()} ${months[myDate.getMonth()]} ${myDate.getFullYear()}`;
  
}
