let raceNumber = Math.floor(Math.random() * 1000); 

let earlyRunner = true;

let runnerAge = 27; 

if(earlyRunner === true && runnerAge >= 18){
    raceNumber += 1000;
}

if(earlyRunner === true && runnerAge >= 18){
    console.log(`You will race at 9:30 am and your race number is ${raceNumber}.`)
} else if(earlyRunner === false && runnerAge >= 18){
    console.log(`You will race at 11:00 am and your race number is ${raceNumber}.`)
} else if(runnerAge < 18){
    console.log(`You will run at 12:30 pm and your race number is ${raceNumber}.`)
}