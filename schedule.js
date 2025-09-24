const axios = require('axios');
const { DateTime } = require("luxon");

const league_url = "https://api-web.nhle.com/v1/schedule/";
const team_season_url = "https://api-web.nhle.com/v1/club-schedule-season/"
const team_url = "https://api-web.nhle.com/v1/club-schedule/"

async function getLeagueSchedule(date) {
    try {
        const response = await axios.get(league_url + date);
        return response.data;
    } catch (error) {
        console.error("Error fetching league schedule:", error);
        throw error;
    }
}

async function getTeamSeasonSchedule(team, date) {
    if (!date) {
        date = "now";
    }
    try {
        const response = await axios.get(`${team_season_url}${team}/${date}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching team season schedule:", error);
        throw error;
    }
}

async function getTeamMonthSchedule(team, date) {
    if (!date) {
        date = "now";
    }
    try {
        const response = await axios.get(`${team_url}${team}/month/${date}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching team month schedule:", error);
        throw error;
    }
}

async function getTeamWeeklySchedule(team, date) {
    if (!date) {
        date = "now";
    }
    try {
        const response = await axios.get(`${team_url}${team}/week/${date}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching team weekly schedule:", error);
        throw error;
    }
}

async function getNextGame(team) {
    let date = new Date();
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    const schedule = await getTeamSeasonSchedule(team, "now")
    i = 0;
    while (schedule["games"][i]["gameDate"] < formattedDate && i < schedule["games"].length) {
        i++;
    }
    if (i < schedule["games"].length) {
        return schedule["games"][i];
    }
    return null;
}  

module.exports = {
    getLeagueSchedule,
    getTeamSeasonSchedule,
    getTeamMonthSchedule,
    getTeamWeeklySchedule,
    getNextGame,
};

