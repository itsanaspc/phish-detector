# 🛡️ Phish Detector – v1.0.0

![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Manifest](https://img.shields.io/badge/Manifest-V3-green)
![Cybersecurity](https://img.shields.io/badge/Domain-Cybersecurity-red)

## Overview

Phish Detector is a lightweight Chrome browser extension developed to identify potentially suspicious websites using rule-based URL analysis and WHOIS domain intelligence.

This project was developed as a cybersecurity mini-project to explore phishing detection, browser security and external API integration.

## Features

- Website URL and domain analysis
- HTTP and HTTPS identification
- Suspicious keyword detection
- Long URL detection
- Potential phishing alerts
- WHOIS domain registration information
- Domain age identification
- Dark and light mode
- Cybersecurity awareness tips

## Project Screenshot

![Phish Detector Screenshot](result.png)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chrome Extension API
- Chrome Storage API
- Manifest V3
- API Ninjas WHOIS API

## Project Structure

```text
phish-detector/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── icon.png
├── test-links.html
├── result.png
└── README.md
```

## Installation

1. Download or clone this repository.
2. Extract the downloaded ZIP file.
3. Open Google Chrome.
4. Navigate to `chrome://extensions/`.
5. Enable Developer Mode.
6. Click Load unpacked.
7. Select the extracted project folder.
8. Open a website and click the Phish Detector extension icon.

## API Configuration

The WHOIS feature requires an API key from API Ninjas.

1. Visit https://api-ninjas.com/.
2. Create an account and obtain an API key.
3. Open `popup.js`.
4. Replace `YOUR_API_KEY_HERE` with your personal API key for local testing.
5. Reload the extension.

Never commit personal API credentials to GitHub.

## Current Limitations

- Uses heuristic-based detection rather than artificial intelligence.
- May produce false-positive and false-negative results.
- Requires manual scanning through the extension popup.
- Trusted-domain checking requires further security improvements.
- Whitelist and history controls are interface placeholders.
- WHOIS functionality depends on external API configuration and availability.

## Future Enhancements

- AI-powered phishing detection
- Advanced risk scoring
- Brand impersonation detection
- Automatic background scanning
- Functional whitelist management
- Scan history
- Real-time threat intelligence
- Lookalike domain detection

## Version

v1.0.0 – Initial Prototype

## Disclaimer

This project is intended for educational and research purposes. It does not guarantee website safety and should not replace professional cybersecurity tools.
