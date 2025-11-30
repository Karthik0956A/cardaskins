import axios from 'axios';
import config from '../config.js';

const mockSteamBaseUrl = config.mockSteamUrl;

export const authenticateUser = async (username) => {
  try {
    const response = await axios.post(`${mockSteamBaseUrl}/steam/login`, {
      username
    });
    return response.data;
  } catch (error) {
    console.error('Steam authentication error:', error);
    throw error;
  }
};

export const getUserInventory = async (steamId) => {
  try {
    const response = await axios.get(`${mockSteamBaseUrl}/steam/user/${steamId}/inventory`);
    return response.data;
  } catch (error) {
    console.error('Steam inventory fetch error:', error);
    throw error;
  }
};

export const sendTradeOffer = async (tradeOfferData) => {
  try {
    const response = await axios.post(`${mockSteamBaseUrl}/steam/tradeoffer/send`, tradeOfferData);
    return response.data;
  } catch (error) {
    console.error('Steam trade offer error:', error);
    throw error;
  }
};

export const acceptTradeOffer = async (tradeOfferId) => {
  try {
    const response = await axios.post(`${mockSteamBaseUrl}/steam/tradeoffer/accept`, {
      tradeOfferId
    });
    return response.data;
  } catch (error) {
    console.error('Steam trade accept error:', error);
    throw error;
  }
};

