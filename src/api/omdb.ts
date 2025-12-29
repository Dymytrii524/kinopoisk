import axios from 'axios'

const API_KEY = '2e6c0102'

export const omdbApi = axios.create({
  baseURL: 'https://www.omdbapi.com/',
  params: {
    apikey: API_KEY,
  },
})
