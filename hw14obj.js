'use strict';

let astronaut = {
    astronautName: 'Софья',
    astronautAge: 32,
    isCommander: false,
    planet: 'Марс',
    missionDuration: 180
};

console.log("~~~~~~~~~~~~~~~~~~~~~~~");
console.log(astronaut);
console.log("~~~~~~~~~~~~~~~~~~~~~~~");
console.log("Имя автронавта: " + astronaut.astronautName);
console.log("Планета: " + astronaut.planet);
console.log("Командир: " + astronaut.isCommander);

console.log("~~~~~~~~~~~~~~~~~~~~~~~");

let newAstronautAge = astronaut.astronautAge + 10;
let newMissionDuration = astronaut.missionDuration + 30;

console.log("Возраст через 10 лет: " + newAstronautAge);
console.log("Длительность миссии после увеличения на 30 дней: " + newMissionDuration + " дней");

console.log("~~~~~~~~~~~~~~~~~~~~~~~");

astronaut.missionDuration = newMissionDuration;
astronaut.isCommander = true;

console.log("Новая длительность миссии: " + astronaut.missionDuration + " дней");
console.log("Новый статус командира: " + astronaut.isCommander);

console.log("~~~~~~~~~~~~~~~~~~~~~~~");




