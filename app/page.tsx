import teams from './randompic';
const teamRed = teams['teamRed'];
const teamBlue = teams['teamBlue'];


export default function Home() {
  return (
    <main>
      <h1>Hello, Next.js!</h1>
      <h2>Team Red</h2>
      <ul>
        {teamRed.map((element, index) => (
          <li key={index}>{element.role}: {element.champion}</li>
        ))}
      </ul>
      <h2>Team Blue</h2>
      <ul>
        {teamBlue.map((element, index) => (
          <li key={index}>{element.role}: {element.champion}</li>
        ))}
      </ul>
    </main>
  );
}
