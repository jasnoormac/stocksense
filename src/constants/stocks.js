export const STOCKS = [
  // Technology
  { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', founded: 1976, description: 'Consumer electronics and software' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', sector: 'Technology', founded: 1975, description: 'Cloud computing and software' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', founded: 1998, description: 'Search, advertising, cloud' },
  { symbol: 'META', name: 'Meta Platforms', sector: 'Technology', founded: 2004, description: 'Social media and VR' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', sector: 'Technology', founded: 1993, description: 'GPUs and AI chips' },
  { symbol: 'AMD', name: 'Advanced Micro Devices', sector: 'Technology', founded: 1969, description: 'CPUs and GPUs' },
  { symbol: 'INTC', name: 'Intel Corp.', sector: 'Technology', founded: 1968, description: 'Semiconductors' },
  { symbol: 'CRM', name: 'Salesforce Inc.', sector: 'Technology', founded: 1999, description: 'CRM software' },
  // EV / Auto
  { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'EV/Auto', founded: 2003, description: 'Electric vehicles and energy' },
  { symbol: 'RIVN', name: 'Rivian Automotive', sector: 'EV/Auto', founded: 2009, description: 'Electric trucks and vans' },
  { symbol: 'F', name: 'Ford Motor Co.', sector: 'EV/Auto', founded: 1903, description: 'Legacy auto + EV transition' },
  { symbol: 'GM', name: 'General Motors', sector: 'EV/Auto', founded: 1908, description: 'Auto manufacturer' },
  // Finance
  { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'Finance', founded: 1799, description: 'Largest US bank' },
  { symbol: 'GS', name: 'Goldman Sachs', sector: 'Finance', founded: 1869, description: 'Investment banking' },
  { symbol: 'V', name: 'Visa Inc.', sector: 'Finance', founded: 1958, description: 'Payment network' },
  { symbol: 'MA', name: 'Mastercard Inc.', sector: 'Finance', founded: 1966, description: 'Payment network' },
  // Fintech
  { symbol: 'PYPL', name: 'PayPal Holdings', sector: 'Fintech', founded: 1998, description: 'Digital payments' },
  { symbol: 'COIN', name: 'Coinbase Global', sector: 'Fintech', founded: 2012, description: 'Crypto exchange' },
  { symbol: 'SQ', name: 'Block Inc.', sector: 'Fintech', founded: 2009, description: 'Payments and Bitcoin' },
  // E-commerce
  { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'E-commerce', founded: 1994, description: 'E-commerce and cloud' },
  { symbol: 'SHOP', name: 'Shopify Inc.', sector: 'E-commerce', founded: 2006, description: 'E-commerce platform' },
  { symbol: 'BABA', name: 'Alibaba Group', sector: 'E-commerce', founded: 1999, description: 'Chinese e-commerce' },
  // Media
  { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'Media', founded: 1997, description: 'Streaming entertainment' },
  { symbol: 'DIS', name: 'Walt Disney Co.', sector: 'Media', founded: 1923, description: 'Entertainment conglomerate' },
  { symbol: 'SPOT', name: 'Spotify Technology', sector: 'Media', founded: 2006, description: 'Music streaming' },
  // Healthcare
  { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', founded: 1886, description: 'Pharma and medical devices' },
  { symbol: 'PFE', name: 'Pfizer Inc.', sector: 'Healthcare', founded: 1849, description: 'Pharmaceutical giant' },
  { symbol: 'UNH', name: 'UnitedHealth Group', sector: 'Healthcare', founded: 1977, description: 'Health insurance' },
  { symbol: 'ABBV', name: 'AbbVie Inc.', sector: 'Healthcare', founded: 2013, description: 'Biopharmaceuticals' },
  // Energy
  { symbol: 'XOM', name: 'ExxonMobil Corp.', sector: 'Energy', founded: 1870, description: 'Oil and gas major' },
  { symbol: 'CVX', name: 'Chevron Corp.', sector: 'Energy', founded: 1879, description: 'Oil and gas major' },
  // Indian ADRs
  { symbol: 'INFY', name: 'Infosys Ltd.', sector: 'Indian ADR', founded: 1981, description: 'Indian IT services' },
  { symbol: 'WIT', name: 'Wipro Ltd.', sector: 'Indian ADR', founded: 1945, description: 'Indian IT services' },
  { symbol: 'HDB', name: 'HDFC Bank Ltd.', sector: 'Indian ADR', founded: 1994, description: "India's largest private bank" },
  { symbol: 'IBN', name: 'ICICI Bank Ltd.', sector: 'Indian ADR', founded: 1994, description: 'Indian private bank' },
  // AI / Data
  { symbol: 'PLTR', name: 'Palantir Technologies', sector: 'AI/Data', founded: 2003, description: 'Data analytics and AI' },
  { symbol: 'SNOW', name: 'Snowflake Inc.', sector: 'AI/Data', founded: 2012, description: 'Cloud data platform' },
  // Mobility / Travel
  { symbol: 'UBER', name: 'Uber Technologies', sector: 'Mobility', founded: 2009, description: 'Ridesharing and delivery' },
  { symbol: 'ABNB', name: 'Airbnb Inc.', sector: 'Travel', founded: 2008, description: 'Home sharing platform' },
]

export const SECTORS = [...new Set(STOCKS.map(s => s.sector))]
