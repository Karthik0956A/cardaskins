# CS:GO Skin Image URLs Guide

This guide explains how to update the skin images with real CS:GO gun images.

## Current Status

The project currently uses placeholder Steam CDN URLs that need to be replaced with actual skin-specific image URLs.

## How to Get Real CS:GO Skin Images

### Method 1: Steam Community Market (Recommended)
1. Go to: https://steamcommunity.com/market/listings/730/
2. Search for each skin (e.g., "AK-47 | Redline")
3. Right-click the skin image → "Copy Image Address"
4. Use that URL in the code

### Method 2: CS:GO Stash
1. Visit: https://csgostash.com/stash
2. Search for the skin
3. Copy the image URL from the skin page

### Method 3: CS.Money API
1. Visit: https://cs.money/
2. Search for the skin
3. Inspect element on the image to get the URL

### Method 4: Skinport Screenshot Tool
1. Visit: https://screenshot.skinport.com/
2. Generate screenshots for each skin
3. Download and host the images, or use their API

## Files to Update

1. `mock-steam/server.js` - mockSkins array
2. `backend/utils/seedMarketplace.js` - demoItems array
3. `frontend/src/pages/Marketplace.jsx` - DEMO_LISTINGS array
4. `backend/controllers/tradeController.js` - DEMO_LISTINGS array

## Skin List

The following skins need image URLs:
- AK-47 | Redline
- AWP | Dragon Lore
- ★ Karambit | Fade
- ★ Sport Gloves | Omega
- M4A4 | Howl
- USP-S | Kill Confirmed
- AK-47 | Vulcan
- AWP | Asiimov

## Important Notes

- Each skin needs a UNIQUE image URL
- URLs should be from reliable sources (Steam CDN, CS:GO databases)
- Make sure URLs are publicly accessible (no authentication required)
- Test each URL in a browser before adding to code

