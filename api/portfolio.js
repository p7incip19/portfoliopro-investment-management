// Mock API endpoints for portfolio data
// In a real application, these would connect to a database or external services

// CORS middleware simulation
function corsHeaders() {
    return {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
    };
}

// Simulate API delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Get portfolio summary
async function getPortfolio(req, res) {
    await delay(300); // Simulate network delay
    
    const portfolio = {
        totalValue: 124580.32,
        cash: 15000.00,
        invested: 109580.32,
        dailyChange: 2.3,
        dailyChangeAmount: 2789.45,
        annualReturn: 12.4,
        riskScore: 6.2
    };
    
    return {
        statusCode: 200,
        headers: corsHeaders(),
        body: JSON.stringify(portfolio)
    };
}

// Get detailed holdings
async function getHoldings(req, res) {
    await delay(400); // Simulate network delay
    
    const holdings = [
        {
            symbol: "AAPL",
            name: "Apple Inc.",
            shares: 100,
            price: 203.00,
            value: 20300.00,
            change: 1.2,
            allocation: 16.3
        },
        {
            symbol: "MSFT",
            name: "Microsoft Corp.",
            shares: 50,
            price: 270.00,
            value: 13500.00,
            change: 0.8,
            allocation: 10.8
        },
        {
            symbol: "GOOGL",
            name: "Alphabet Inc.",
            shares: 30,
            price: 306.67,
            value: 9200.00,
            change: -0.5,
            allocation: 7.4
        },
        {
            symbol: "AMZN",
            name: "Amazon.com Inc.",
            shares: 25,
            price: 300.00,
            value: 7500.00,
            change: 2.1,
            allocation: 6.0
        },
        {
            symbol: "TSLA",
            name: "Tesla Inc.",
            shares: 80,
            price: 225.00,
            value: 18000.00,
            change: -1.8,
            allocation: 14.4
        }
    ];
    
    return {
        statusCode: 200,
        headers: corsHeaders(),
        body: JSON.stringify(holdings)
    };
}

// Get transaction history
async function getTransactions(req, res) {
    await delay(300); // Simulate network delay
    
    const transactions = [
        {
            date: "2026-01-15",
            type: "BUY",
            symbol: "AAPL",
            shares: 50,
            price: 195.50,
            amount: 9775.00
        },
        {
            date: "2026-01-20",
            type: "SELL",
            symbol: "TSLA",
            shares: 20,
            price: 210.00,
            amount: 4200.00
        },
        {
            date: "2026-01-25",
            type: "BUY",
            symbol: "MSFT",
            shares: 25,
            price: 310.00,
            amount: 7750.00
        }
    ];
    
    return {
        statusCode: 200,
        headers: corsHeaders(),
        body: JSON.stringify(transactions)
    };
}

// Add a new transaction
async function addTransaction(req, res) {
    await delay(500); // Simulate network delay
    
    // In a real API, we would validate and store the transaction
    const transaction = JSON.parse(req.body);
    
    // Return success response
    return {
        statusCode: 201,
        headers: corsHeaders(),
        body: JSON.stringify({
            success: true,
            message: "Transaction added successfully",
            transaction: {
                ...transaction,
                id: Math.floor(Math.random() * 1000000) // Simulate generated ID
            }
        })
    };
}

// Export API functions
module.exports = {
    getPortfolio,
    getHoldings,
    getTransactions,
    addTransaction
};