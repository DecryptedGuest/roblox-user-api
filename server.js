const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

const SHEET_ID = "1Ovtd2YZKVU068GHvdfmS2itB7P0w1edaSsBD8aLw1J4";
const API_KEY = "AIzaSyCjNssxwmb0k7Svr2v-VlnEv4O8LE5OqCE";
const RANGE = "A2:A"; // usernames below header

app.get("/userlist", async (req, res) => {
    try {
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
        const response = await axios.get(url);

        const rows = response.data.values || [];
        const users = rows.map(row => row[0]);

        res.json({ users });

    } catch (error) {
        res.status(500).json({ error: "Failed to fetch sheet data" });
    }
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});