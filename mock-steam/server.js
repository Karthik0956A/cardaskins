import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// Mock user database
const mockUsers = new Map();
const mockInventories = new Map();

// Allowed credentials - only this account can login
const ALLOWED_USERNAME = 'rg___72727';
const ALLOWED_PASSWORD = 'R@123';

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(express.static('public'));
// Serve static Steam logo image
app.use('/images', express.static('images'));

// Mock skins data with real CS:GO skin images
const mockSkins = [
  {
    itemId: 'AK-47_REDLINE',
    name: 'AK-47 | Redline (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=800&h=600&fit=crop',
    float: 0.35,
    wear: 'Field-Tested',
    rarity: 'Classified',
    valueUSD: 125.50
  },
  {
    itemId: 'AWP_DRAGONLORE',
    name: 'AWP | Dragon Lore (Factory New)',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    float: 0.01,
    wear: 'Factory New',
    rarity: 'Contraband',
    valueUSD: 8500.00
  },
  {
    itemId: 'KNIFE_FADE',
    name: '★ Karambit | Fade (Factory New)',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    float: 0.02,
    wear: 'Factory New',
    rarity: 'Covert',
    valueUSD: 3200.75
  },
  {
    itemId: 'GLOVES_SPORT',
    name: '★ Sport Gloves | Omega (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop',
    float: 0.28,
    wear: 'Field-Tested',
    rarity: 'Covert',
    valueUSD: 2100.00
  },
  {
    itemId: 'M4A4_HOWL',
    name: 'M4A4 | Howl (Minimal Wear)',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop',
    float: 0.12,
    wear: 'Minimal Wear',
    rarity: 'Contraband',
    valueUSD: 5400.00
  },
  {
    itemId: 'USP_KILL',
    name: 'USP-S | Kill Confirmed (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=400&h=300&fit=crop',
    float: 0.18,
    wear: 'Field-Tested',
    rarity: 'Classified',
    valueUSD: 85.25
  },
  {
    itemId: 'AK_VULCAN',
    name: 'AK-47 | Vulcan (Factory New)',
    image: 'https://images.unsplash.com/photo-1582095133172-a57f07cc4e8e?w=400&h=300&fit=crop',
    float: 0.05,
    wear: 'Factory New',
    rarity: 'Classified',
    valueUSD: 450.00
  },
  {
    itemId: 'AWP_ASIIMOV',
    name: 'AWP | Asiimov (Field-Tested)',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
    float: 0.22,
    wear: 'Field-Tested',
    rarity: 'Covert',
    valueUSD: 380.50
  }
];

// Routes
app.get('/steam/auth', (req, res) => {
  res.json({
    redirectUrl: '/login',
    message: 'Redirect to Steam login page'
  });
});

app.post('/steam/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: 'Username and password are required'
    });
  }
  
  // Only allow specific credentials
  if (username !== ALLOWED_USERNAME || password !== ALLOWED_PASSWORD) {
    return res.status(401).json({
      success: false,
      message: 'Invalid username or password. Only the account "rg___72727" with the correct password can login.'
    });
  }
  
  // Generate consistent Steam ID for this user (so inventory persists)
  const steamId64 = `76561198012345678`; // Fixed ID for consistent inventory
  
  // Create or get user - always update avatar to Steam logo for rg___72727
  const steamLogoAvatar = `https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png`;
  
  if (!mockUsers.has(username)) {
    mockUsers.set(username, {
      steamId: steamId64,
      username: username,
      avatar: steamLogoAvatar,
      nickname: username
    });
    
    // Assign all available skins to this user's inventory
    mockInventories.set(steamId64, mockSkins);
  }
  
  const user = mockUsers.get(username);
  // Always update avatar to Steam logo for this user
  user.avatar = steamLogoAvatar;
  
  res.json({
    success: true,
    steamId: user.steamId,
    username: user.username,
    avatar: user.avatar,
    nickname: user.nickname
  });
});

app.get('/steam/user/:steamId/inventory', (req, res) => {
  const { steamId } = req.params;
  
  const inventory = mockInventories.get(steamId) || [];
  
  res.json({
    success: true,
    steamId,
    items: inventory
  });
});

app.post('/steam/tradeoffer/send', (req, res) => {
  const { tradeOfferId, partnerSteamId, items } = req.body;
  
  console.log('Trade offer sent:', { tradeOfferId, partnerSteamId, items });
  
  res.json({
    success: true,
    tradeOfferId: tradeOfferId || `offer_${Date.now()}`,
    status: 'sent',
    message: 'Trade offer sent successfully'
  });
});

app.post('/steam/tradeoffer/accept', (req, res) => {
  const { tradeOfferId } = req.body;
  
  console.log('Trade offer accepted:', tradeOfferId);
  
  res.json({
    success: true,
    tradeOfferId,
    status: 'accepted',
    message: 'Trade offer accepted successfully'
  });
});

// Steam-style login page
app.get('/login', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sign In - Steam</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: "Motiva Sans", Arial, sans-serif;
            background: linear-gradient(to bottom, #1b2838 0%, #16202d 100%);
            color: #c7d5e0;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .login-container {
            background: #16202d;
            border: 1px solid #2a475e;
            border-radius: 4px;
            padding: 40px;
            width: 100%;
            max-width: 500px;
            box-shadow: 0 0 20px rgba(0,0,0,0.5);
        }
        .steam-logo {
            text-align: center;
            margin-bottom: 30px;
        }
        .steam-logo h1 {
            color: #66c0f4;
            font-size: 32px;
            font-weight: 300;
            letter-spacing: 2px;
        }
        .form-group {
            margin-bottom: 20px;
        }
        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #c7d5e0;
            font-size: 14px;
        }
        .form-group input {
            width: 100%;
            padding: 12px;
            background: #1b2838;
            border: 1px solid #2a475e;
            border-radius: 3px;
            color: #c7d5e0;
            font-size: 14px;
        }
        .form-group input:focus {
            outline: none;
            border-color: #66c0f4;
        }
        .btn-signin {
            width: 100%;
            padding: 12px;
            background: linear-gradient(to bottom, #66c0f4 0%, #4c94c0 100%);
            border: none;
            border-radius: 3px;
            color: #fff;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: background 0.2s;
        }
        .btn-signin:hover {
            background: linear-gradient(to bottom, #7bc8f4 0%, #5ba4d0 100%);
        }
        .footer {
            margin-top: 40px;
            text-align: center;
            font-size: 12px;
            color: #8f98a0;
        }
        .footer a {
            color: #66c0f4;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="login-container">
        <div class="steam-logo">
            <h1>STEAM</h1>
        </div>
        <form id="loginForm">
            <div class="form-group">
                <label for="username">Account Name</label>
                <input type="text" id="username" name="username" required autofocus>
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" required>
            </div>
            <div id="errorMessage" style="display: none; color: #c92323; margin-bottom: 15px; padding: 10px; background: rgba(201, 35, 35, 0.1); border: 1px solid #c92323; border-radius: 3px; font-size: 14px;"></div>
            <button type="submit" class="btn-signin">Sign In</button>
        </form>
        <div class="footer">
            <p>© 2024 Valve Corporation. All rights reserved.</p>
            <p>This is a mock Steam login for CardaSkins</p>
        </div>
    </div>
    <script>
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('errorMessage');
            
            // Hide error message
            errorDiv.style.display = 'none';
            
            try {
                const response = await fetch('/steam/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                
                const data = await response.json();
                if (data.success) {
                    // Structure user data correctly for frontend
                    const userData = {
                        steamId: data.steamId,
                        username: data.username,
                        avatar: data.avatar,
                        nickname: data.nickname || data.username
                    };
                    // Store user data
                    localStorage.setItem('steamUser', JSON.stringify(userData));
                    // Send message to parent window with correct structure
                    if (window.opener && !window.opener.closed) {
                        window.opener.postMessage({ 
                            type: 'STEAM_LOGIN_SUCCESS', 
                            user: userData 
                        }, '*');
                        window.close();
                    } else {
                        // If opener is closed, show error
                        document.getElementById('errorMessage').textContent = 'Parent window closed. Please try again.';
                        document.getElementById('errorMessage').style.display = 'block';
                    }
                } else {
                    // Show error message
                    errorDiv.textContent = data.message || 'Login failed. Please check your credentials.';
                    errorDiv.style.display = 'block';
                }
            } catch (error) {
                console.error('Login error:', error);
                errorDiv.textContent = 'Login failed. Please try again.';
                errorDiv.style.display = 'block';
            }
        });
    </script>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(`🎮 Mock Steam API running on port ${PORT}`);
});

