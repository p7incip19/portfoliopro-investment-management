# PortfolioPro - Investment Portfolio Management Website

A comprehensive investment portfolio management website built with HTML, CSS, and JavaScript. It provides a clean, modern interface for tracking and managing investment portfolios.

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Real-time Portfolio Tracking**: Visual dashboard with portfolio value and performance indicators
- **Interactive Charts**: Visual representation of portfolio performance
- **Modern UI**: Clean, professional design with intuitive navigation
- **Performance Metrics**: Shows portfolio value, daily changes, and key metrics
- **Transaction History**: Track all buy/sell transactions
- **Asset Allocation**: View percentage breakdown of holdings

## Structure

The website consists of multiple files:

- `index.html`: The main page structure
- `styles.css`: All styling and responsive design
- `script.js`: Interactive functionality and data handling
- `data/portfolio.json`: Sample portfolio data
- `api/portfolio.js`: API endpoint simulation
- `package.json`: Project dependencies and scripts
- `.gitignore`: Files to ignore in version control

## How to Use Locally

1. Clone or download the repository
2. Open `index.html` in any modern web browser
3. Alternatively, use the npm script:
   ```bash
   npm install
   npm start
   ```
4. Navigate using the top menu
5. View portfolio data on the dashboard

## Deployment Options

### Option 1: GitHub Pages (Recommended for static sites)
1. Create a new private repository on GitHub
2. Push this code to your repository
3. Enable GitHub Pages in your repository settings
4. Your site will be available at `https://<your-username>.github.io/<repository-name>`

### Option 2: Netlify
1. Create a Netlify account
2. Drag and drop the project folder to Netlify's dashboard
3. Or connect your GitHub repository to Netlify
4. Deploy with one click

### Option 3: Vercel
1. Create a Vercel account
2. Install Vercel CLI: `npm i -g vercel`
3. Run `vercel` in your project directory
4. Follow the prompts to deploy

### Option 4: Self-hosting
Deploy the files to any web server that can serve static files.

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- Vanilla JavaScript (ES6+)
- Canvas API for chart rendering
- JSON for data storage
- REST API concepts (simulated)

## Development

To run the project locally during development:

1. Install Node.js if not already installed
2. Install the development dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

## API Endpoints (Simulated)

The project includes simulated API endpoints in `api/portfolio.js`:
- GET `/api/portfolio` - Portfolio summary data
- GET `/api/holdings` - Detailed holdings
- GET `/api/transactions` - Transaction history
- POST `/api/transactions` - Add new transaction

## Future Enhancements

Potential additions could include:
- Integration with financial APIs for real market data (Alpha Vantage, IEX Cloud, etc.)
- User authentication and secure portfolio storage
- Detailed transaction history with filtering
- Advanced analytics and reporting
- Export functionality for reports (PDF, CSV)
- Dark/light theme toggle
- Real-time notifications
- Asset allocation recommendations
- Tax optimization tools
- Risk assessment tools

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you encounter any issues or have questions, please file an issue in the GitHub repository.

This website serves as a foundation that can be expanded with additional features as needed.