# TraceLens — Phishing Detection Tool

TraceLens is a web-based security analysis tool designed to help identify potentially malicious URLs and phishing messages.

## Features

- **URL Analysis**
  - URL structure and protocol analysis.
  - Detection of suspicious URL characteristics.
  - Google Safe Browsing integration.

- **Message Analysis**
  - Detection of suspicious links and email addresses.
  - Identification of urgency and credential-related language.
  - Phishing classification using the OpenTextShield model.

- **Dashboard**
  - View analysis results.
  - Track previous scans.
  - Access locally stored scan history.

## Built With

- React
- Vite
- JavaScript
- Node.js
- Express.js
- Google Safe Browsing API
- OpenTextShield API
- LocalStorage

## Getting Started

1. Clone the repository.
2. Install the dependencies in the frontend and backend directories.
3. Configure the required API keys in a `.env` file.
4. Start the backend server.
5. Start the frontend development server.
6. Open the application in your browser.

## Security Notes

- API keys should be stored in environment variables and never committed to GitHub.
- External threat intelligence and classification services are used for analysis.
- TraceLens is an educational security analysis tool, not a guarantee that a URL or message is safe.

## License

MIT
