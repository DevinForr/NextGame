const express = require('express');
const cors = require('cors');
const { DateTime } = require("luxon");
const {
    getLeagueSchedule,
    getTeamSeasonSchedule,
    getTeamMonthSchedule,
    getTeamWeeklySchedule,
    getNextGame
} = require('./schedule');
const { getStandings, listStandingsByConference, listStandingsByDivision, displayStandings } = require('./standings');

const app = express();
app.use(cors());
app.use(express.json());
const path = require('path');

app.get('/league-schedule/{date}', async (req, res) => {
    try {
        const date = req.params.date || "now";
        const data = await getLeagueSchedule(date);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/team-schedule/:team/:option/{date}', async (req, res) => {
    try {
        const date = req.params.date || "now";
        const { team, option } = req.params;
        let data;
        if (option == 1) data = await getTeamSeasonSchedule(team, date);
        else if (option == 2) data = await getTeamMonthSchedule(team, date);
        else if (option == 3) data = await getTeamWeeklySchedule(team, date);
        else throw new Error("Invalid option");
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/next-game/:team', async (req, res) => {
    try {
        const team = req.params.team;
        const data = await getNextGame(team);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/to-timezone", (req, res) => {
  try {
    const { utcTime, timeZone } = req.body;
    console.log("Incoming body:", req.body); // 👈 log
     console.log("utcTime:", utcTime);
    console.log("timeZone:", timeZone);

    if (!utcTime || !timeZone) {
      return res.status(400).json({ error: "utcTime and timeZone are required" });
    }

    // Convert UTC → user timezone
    let localTime;
    try {
      localTime = DateTime.fromISO(utcTime, { zone: "utc" })
        .setZone(timeZone)
        .toFormat("hh:mm a ZZZZ");
    } catch (err) {
      console.error("Luxon conversion failed:", err);
      return res.status(400).json({ error: "Invalid date or timezone" });
    }
    console.log("Converted localTime:", localTime);

    res.json({
      utcTime,
      timeZone,
      localTime
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/record/:team', async (req, res) => {
    const {team} = req.params;
    if (!team) {
        return res.status(400).json({ error: "Team is required" });
    }
    try {
        const standings = await getStandings();
        let teamStanding = null;
        for (let i = 0; i < standings["standings"].length; i++) {
            if (standings["standings"][i]["teamAbbrev"]["default"] === team) {
                teamStanding = standings["standings"][i];
                break;
            }
        }
        res.json({
            teamStanding: teamStanding
        });
    } catch (err) {
        console.log(err)
        res.status(500).json({ error: err.message });
    }
});

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));