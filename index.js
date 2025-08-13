const month = document.querySelector(`.month`);
const day = document.querySelector(`.day`);
const date = document.querySelector(`.date`);
const year = document.querySelector(`.year`);
const time = document.querySelector(`.time`);
const todayDate = new Date();

const fullYear = todayDate.getFullYear();
const fullMonth = todayDate.getMonth();
const fullDay = todayDate.getDay();
const fullDate = todayDate.getDate();
year.innerHTML = fullYear;
date.innerHTML = fullDate;
const arrDay = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const arrMonth = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
for (let i = 0; i < arrMonth.length; i++) {
  if (fullMonth === i) {
    month.innerHTML = `${arrMonth[i]}`;
  }
}
for (let i = 0; i < arrDay.length; i++) {
  if (fullDay === i) {
    day.innerHTML = `${arrDay[i]}`;
  }
}

setInterval(() => {
  const now = new Date();

  const fullTime = now.toLocaleTimeString();
  time.innerHTML = `${fullTime}`;
}, 1000);
