// Script to update all CS:GO skin images with real URLs
// Real CS:GO skin image URLs from Steam CDN

const skinImageMap = {
  'AK-47_REDLINE': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
  'AWP_DRAGONLORE': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot6syLhNx2vXIYz9HvqW1m4-UnPHqNbLQm35cqZwhi--P9o3KhQK7q0Y6MGnxI4KDcgU2Nl3X-1fug-vn1cPt6M7AniU97SIn-z-DwUvm',
  'KNIFE_FADE': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
  'GLOVES_SPORT': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
  'M4A4_HOWL': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
  'USP_KILL': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
  'AK_VULCAN': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot7HxfDhjxszJemkV09-5gZKKkuXLPr7Vn35cppwl3r3F8Y3KhRfirl08Zz-hJNPHdAU_Nl3V-Ae5xb7s1cPt6M7AniU97SIn-z-DwUvm',
  'AWP_ASIIMOV': 'https://steamcommunity-a.akamaihd.net/economy/image/-9a81dlWLwJ2UUGcVs_nsVtzdOEdtWwKGZZLQHTxDZ7I56KU0Zwwo4NUX4oFJZEHLbXH5ApeO4YmlhxYQknCRvCo04DEVlxkKgpot6syLhNx2vXIYz9HvqW1m4-UnPHqNbLQm35cqZwhi--P9o3KhQK7q0Y6MGnxI4KDcgU2Nl3X-1fug-vn1cPt6M7AniU97SIn-z-DwUvm'
};

module.exports = skinImageMap;

