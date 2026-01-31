// PortfolioPro - Investment Portfolio Management Website

// Portfolio data management
let portfolioData = {
    totalValue: 124580.32,
    cash: 15000.00,
    invested: 109580.32,
    dailyChange: 2.3,
    dailyChangeAmount: 2789.45,
    annualReturn: 12.4,
    riskScore: 6.2,
    holdings: [
        { symbol: 'AAPL', name: 'Apple Inc.', shares: 100, value: 20300.00, change: 1.2, allocation: 16.3 },
        { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 50, value: 13500.00, change: 0.8, allocation: 10.8 },
        { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 30, value: 9200.00, change: -0.5, allocation: 7.4 },
        { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 25, value: 7500.00, change: 2.1, allocation: 6.0 },
        { symbol: 'TSLA', name: 'Tesla Inc.', shares: 80, value: 18000.00, change: -1.8, allocation: 14.4 }
    ],
    transactions: [
        { date: '2026-01-15', type: 'BUY', symbol: 'AAPL', shares: 50, price: 195.50, amount: 9775.00 },
        { date: '2026-01-20', type: 'SELL', symbol: 'TSLA', shares: 20, price: 210.00, amount: 4200.00 },
        { date: '2026-01-25', type: 'BUY', symbol: 'MSFT', shares: 25, price: 310.00, amount: 7750.00 }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard chart
    initDashboardChart();
    
    // Add event listeners for navigation
    setupNavigation();
    
    // Add event listener for the CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            alert('Thank you for your interest! Sign up to start managing your portfolio.');
        });
    }
    
    // Initialize portfolio data display
    updatePortfolioDisplay();
    
    // Set up form submission for adding transactions
    setupTransactionForm();
});

function initDashboardChart() {
    // In a real implementation, this would initialize a chart library like Chart.js
    // For now, we'll simulate the chart with a placeholder
    
    const canvas = document.getElementById('portfolioChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Set canvas dimensions
    canvas.width = 600;
    canvas.height = 300;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw a simple line chart representation
    ctx.beginPath();
    ctx.moveTo(50, 250);
    ctx.lineTo(150, 200);
    ctx.lineTo(250, 180);
    ctx.lineTo(350, 220);
    ctx.lineTo(450, 150);
    ctx.lineTo(550, 100);
    ctx.strokeStyle = '#3498db';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Draw axes
    ctx.beginPath();
    ctx.moveTo(50, 50);
    ctx.lineTo(50, 250);
    ctx.lineTo(580, 250);
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Add labels
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '12px Arial';
    ctx.fillText('Jan', 50, 270);
    ctx.fillText('Feb', 150, 270);
    ctx.fillText('Mar', 250, 270);
    ctx.fillText('Apr', 350, 270);
    ctx.fillText('May', 450, 270);
    ctx.fillText('Jun', 550, 270);
    
    ctx.fillText('Value ($)', 10, 30);
}

function setupNavigation() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Function to update all portfolio displays
function updatePortfolioDisplay() {
    updatePortfolioSummary();
    updateHoldingsTable();
    updateTransactionsList();
}

// Function to update portfolio summary
function updatePortfolioSummary() {
    const valueElement = document.querySelector('.value');
    const changeElement = document.querySelector('.change');
    
    if (valueElement) {
        valueElement.textContent = `$${portfolioData.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
    
    if (changeElement) {
        changeElement.textContent = `${portfolioData.dailyChange >= 0 ? '+' : ''}${portfolioData.dailyChange}% today ($${portfolioData.dailyChangeAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })})`;
        
        if (portfolioData.dailyChange >= 0) {
            changeElement.className = 'change positive';
        } else {
            changeElement.className = 'change negative';
        }
    }
}

// Function to update holdings table
function updateHoldingsTable() {
    const holdingsContainer = document.querySelector('.holdings-table'); // This would be added to HTML if we had a table
    if (!holdingsContainer) return;
    
    // This would populate a holdings table if we had one in the HTML
    console.log("Holdings:", portfolioData.holdings);
}

// Function to update transactions list
function updateTransactionsList() {
    const transactionsContainer = document.querySelector('.transactions-list'); // This would be added to HTML if we had a list
    if (!transactionsContainer) return;
    
    // This would populate a transactions list if we had one in the HTML
    console.log("Transactions:", portfolioData.transactions);
}

// Set up transaction form
function setupTransactionForm() {
    // In a real implementation, we would have a form for adding transactions
    // This is just a placeholder for future functionality
}

// Simulate portfolio value updates
setInterval(() => {
    // Simulate minor fluctuations in portfolio value for demo purposes
    const fluctuation = (Math.random() - 0.5) * 0.5; // Random fluctuation between -0.25% and +0.25%
    portfolioData.dailyChange = parseFloat((portfolioData.dailyChange + fluctuation).toFixed(2));
    portfolioData.totalValue = parseFloat((portfolioData.totalValue * (1 + fluctuation/100)).toFixed(2));
    
    updatePortfolioDisplay();
}, 10000); // Update every 10 seconds for demo purposes