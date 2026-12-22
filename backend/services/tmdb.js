const axios = require("axios");
const https = require("node:https");

// Use IPv4 for TMDB requests
const httpsAgent = new https.Agent({
  family: 4,
  keepAlive: true
});

const tmdb = axios.create({

  baseURL: process.env.TMDB_BASE_URL,

  httpsAgent: httpsAgent,

  headers: {
    Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN.trim()}`,
    Accept: "application/json"
  },

  params: {
    language: "en-US"
  },

  timeout: 10000
});

module.exports = tmdb;