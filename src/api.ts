import axios from 'axios';

import type { LatestResponse, EvolutionEntry } from './types.js';

const BASE_URL = "https://api.bluelytics.com.ar/v2"

export const getLatest = async (): Promise<LatestResponse> => {
    try {
        const response = await axios.get<LatestResponse>(`${BASE_URL}/latest`);
        return response.data
    } catch (err) {
        console.error('Error at trying to connect to the api');
        process.exit(1);
    }
}

export const getEvolution = async (day: number): Promise<EvolutionEntry[]> => {
    try {
        const response = await axios.get<EvolutionEntry[]>(`${BASE_URL}/evolution.json?days=${day}`);
        return response.data
    } catch (err) {
        console.error('Error at trying to get response to the api');
        process.exit(1);
    }
}