import { random } from 'colors';
import { championsTop,championsJungle,championsMid,championsADC,championsSupport } from './champions';

interface Team  {role: string; champion: string};
interface Teams {teamRed: Team[]; teamBlue: Team[]};

const topLaners = championsTop;

const junglers = championsJungle;

const midLaners = championsMid;

const adc = championsADC;

const supports = championsSupport;

function getRandomChampion(champions: string[], count: number): string[]{
    const pool = [...champions];
    const selectedChampions: string[] = [];
    for (let i = 0; i < count && pool.length > 0; i++){
    const randomIndex = Math.floor(Math.random() * pool.length);
    selectedChampions.push(pool[randomIndex]);
    pool.splice(randomIndex,1);
}
    return selectedChampions;
}

const randomTopLaners = getRandomChampion(topLaners,2);
const randomJunglers = getRandomChampion(junglers,2);
const randomMidLaners = getRandomChampion(midLaners,2);
const randomADCs = getRandomChampion(adc,2);
const randomSupports = getRandomChampion(supports,2);
const randomLaners = [
    ...randomTopLaners,
    ...randomJunglers,
    ...randomMidLaners,
    ...randomADCs,
    ...randomSupports
];


function getRandomTeam(randomLaners: string[]): Teams{
    const teamRed: Team[] =[
        {role: "Top", "champion": randomLaners[0]},
        {role: "Jungle", "champion": randomLaners[2]},
        {role: "Mid", "champion": randomLaners[4]},
        {role: "ADC", "champion": randomLaners[6]},
        {role: "Support", "champion": randomLaners[8]},
    ]
    const teamBlue: Team[] =[
        {role: "Top", "champion": randomLaners[1]},
        {role: "Jungle", "champion": randomLaners[3]},
        {role: "Mid", "champion": randomLaners[5]},
        {role: "ADC", "champion": randomLaners[7]},
        {role: "Support", "champion": randomLaners[9]},
    ];
    return {teamRed, teamBlue};
}

const teams = getRandomTeam(randomLaners);
console.log(randomLaners);
// console.log("Team Red:", teams.teamRed);
// console.log("Team Blue:", teams.teamBlue);

export default teams;