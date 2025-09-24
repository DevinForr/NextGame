// index.js
const axios = require("axios");

const url = "https://api-web.nhle.com/v1/standings/now";

async function getStandings() {
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (err) {
    console.error("Error fetching standings:", err.message);
    return null;
  }
  
}

async function listStandings() {
    const standings = await getStandings();
    for (let i = 0; i < standings["standings"].length; i++) {
        teamName = standings["standings"][i]["teamName"]["default"];
        points = standings["standings"][i]["points"];
        console.log(`${i + 1}. ${teamName} - ${points} points`);
    }
}

async function listStandingsByConference(conference) {
    const standings = await getStandings();
    let count = 1;
    for (let i = 0; i < standings["standings"].length; i++) {
        if (standings["standings"][i]["conferenceName"] === conference) {
            teamName = standings["standings"][i]["teamName"]["default"];
            points = standings["standings"][i]["points"];
            console.log(`${count}. ${teamName} - ${points} points`);
            count++;
        }
    }
}

async function listStandingsByDivision(division) {
    const standings = await getStandings();
    let count = 1;
    for (let i = 0; i < standings["standings"].length; i++) {
        if (standings["standings"][i]["divisionName"] === division) {
            teamName = standings["standings"][i]["teamName"]["default"];
            points = standings["standings"][i]["points"];
            console.log(`${count}. ${teamName} - ${points} points`);
            count++;
        }
    }
}

async function displayStandings(option) {
   if (option === 1) {
       console.log("Overall Standings:");
       await listStandings();
   } else if (option === 2) {
       console.log("Eastern Conference Standings:");
       await listStandingsByConference("Eastern");
       console.log("Western Conference Standings:");
       await listStandingsByConference("Western");
   } else if (option === 3) {
       console.log("Atlantic Division Standings:");
       await listStandingsByDivision("Atlantic");
       console.log("Metropolitan Division Standings:");
       await listStandingsByDivision("Metropolitan");
       console.log("Central Division Standings:");
       await listStandingsByDivision("Central");
       console.log("Pacific Division Standings:");
       await listStandingsByDivision("Pacific");
   }
}

displayStandings(3);

module.exports = { getStandings, listStandingsByConference, listStandingsByDivision, displayStandings };