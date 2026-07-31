'use strict';

let astronautName = 'Софья';
let astronautAge = 32;
let isCommander = false;
let planet = 'Марс';
let missionDuration = 180;
console.log("~~~~~~~~~~~~~~~~~~~~~~~");



console.log("Имя автронавта: " + astronautName);
console.log('Планета: ' + planet);
console.log("Командир: " + isCommander);
console.log("~~~~~~~~~~~~~~~~~~~~~~~");

let newAstronautAge = astronautAge + 10;
let newMissionDuration = missionDuration + 30;


console.log("Возраст астронавта через 10 лет: " + newAstronautAge);
console.log("Длительность миссии после увеличения на 30 дней: " + newMissionDuration + " дней");
console.log("~~~~~~~~~~~~~~~~~~~~~~~");


missionDuration = newMissionDuration;
isCommander = true;


console.log("Новая длительность миссии: " + missionDuration + " дней");
console.log("Новый статус командира: " + isCommander);
console.log("~~~~~~~~~~~~~~~~~~~~~~~");