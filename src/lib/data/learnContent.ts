export interface LessonMeta {
  slug: string
  title: string
  category: string
  readingTime: number
  difficulty: 'Beginner' | 'Intermediate'
  excerpt: string
  icon: string
}

export interface Lesson extends LessonMeta {
  content: string
}

export const LESSONS: Lesson[] = [
  {
    slug: 'what-is-a-stock',
    title: 'What Is a Stock?',
    category: 'Fundamentals',
    readingTime: 5,
    difficulty: 'Beginner',
    icon: '📈',
    excerpt: 'Learn what stocks are, why companies issue them, and what it means to own a piece of a public company.',
    content: `
      <h2>Stocks: A Slice of Ownership</h2>
      <p>A <strong>stock</strong> (also called a <em>share</em> or <em>equity</em>) represents a unit of ownership in a company. When you buy a stock, you become a <strong>shareholder</strong> — a part-owner of that business, however small.</p>

      <h3>Why Do Companies Issue Stocks?</h3>
      <p>Companies sell stocks to raise money — called <strong>capital</strong> — without taking on debt. This capital funds growth: hiring employees, building factories, launching products, or acquiring competitors. This process is called an <strong>Initial Public Offering (IPO)</strong> when a company lists on a stock exchange for the first time.</p>

      <h3>What Do You Get as a Shareholder?</h3>
      <ul>
        <li><strong>Price appreciation</strong>: If the company grows and becomes more valuable, its stock price rises.</li>
        <li><strong>Dividends</strong>: Some companies share profits directly with shareholders as regular cash payments.</li>
        <li><strong>Voting rights</strong>: Most stocks give you a vote on major company decisions at annual meetings.</li>
      </ul>

      <h3>Types of Stocks</h3>
      <p><strong>Common stock</strong> is what most people buy. It gives you ownership, potential dividends, and voting rights but places you last in line if the company goes bankrupt.</p>
      <p><strong>Preferred stock</strong> typically pays a fixed dividend and gets priority over common stock in bankruptcy, but usually has no voting rights.</p>

      <h3>Key Takeaway</h3>
      <p>Buying a stock means buying a small ownership stake in a real business. Your returns depend on that business performing well over time. This simple concept is the foundation of long-term wealth-building through the stock market.</p>
    `,
  },
  {
    slug: 'how-stock-markets-work',
    title: 'How Stock Markets Work',
    category: 'Fundamentals',
    readingTime: 6,
    difficulty: 'Beginner',
    icon: '🏛️',
    excerpt: 'Understand how stock exchanges operate, who the key players are, and how orders get matched and executed.',
    content: `
      <h2>The Marketplace for Shares</h2>
      <p>A <strong>stock market</strong> is an organized marketplace where buyers and sellers trade shares of publicly listed companies. The two largest US exchanges are the <strong>NYSE</strong> (New York Stock Exchange) and the <strong>NASDAQ</strong>.</p>

      <h3>How Prices Are Set</h3>
      <p>Stock prices are determined by <strong>supply and demand</strong>. If more people want to buy a stock than sell it, the price rises. If more want to sell, the price falls. This happens continuously during market hours (9:30 AM – 4:00 PM ET on weekdays).</p>

      <h3>The Order Book</h3>
      <p>Every exchange maintains an <strong>order book</strong> — a live record of all buy and sell orders with their prices and quantities. A <strong>market order</strong> executes immediately at the best available price. A <strong>limit order</strong> only executes at a price you specify.</p>

      <h3>Key Players</h3>
      <ul>
        <li><strong>Retail investors</strong>: Individuals like you, trading through brokers like Fidelity, Charles Schwab, or Robinhood.</li>
        <li><strong>Institutional investors</strong>: Mutual funds, pension funds, hedge funds — they move the largest amounts of money.</li>
        <li><strong>Market makers</strong>: Firms that always stand ready to buy or sell, providing liquidity to the market.</li>
      </ul>

      <h3>Bull vs. Bear Markets</h3>
      <p>A <strong>bull market</strong> is a sustained period of rising prices (typically 20%+ from lows). A <strong>bear market</strong> is a sustained decline of 20% or more from recent highs. Historically, bull markets last longer than bear markets — the long-run trend of stock markets has been upward.</p>

      <h3>Key Takeaway</h3>
      <p>Stock markets are price-discovery mechanisms. They aggregate the collective expectations of millions of participants about the future value of businesses. Understanding this helps you tune out daily noise and focus on long-term fundamentals.</p>
    `,
  },
  {
    slug: 'understanding-pe-ratio',
    title: 'Understanding the P/E Ratio',
    category: 'Valuation',
    readingTime: 5,
    difficulty: 'Beginner',
    icon: '🔢',
    excerpt: 'The Price-to-Earnings ratio is the most widely used valuation metric. Learn what it means and how to use it.',
    content: `
      <h2>The Most Important Valuation Metric</h2>
      <p>The <strong>Price-to-Earnings (P/E) ratio</strong> tells you how much investors are paying for each dollar of a company's earnings. It's the most widely used way to judge whether a stock is cheap or expensive.</p>

      <h3>The Formula</h3>
      <pre><code>P/E Ratio = Stock Price ÷ Earnings Per Share (EPS)</code></pre>
      <p>For example: if a stock trades at $100 and the company earned $5 per share last year, the P/E ratio is <strong>20</strong>. This means investors are paying $20 for every $1 of earnings.</p>

      <h3>What P/E Tells You</h3>
      <ul>
        <li><strong>High P/E (30+)</strong>: The market expects high future growth. Common in tech companies. But if growth disappoints, the stock can fall sharply.</li>
        <li><strong>Low P/E (under 15)</strong>: The company is cheap relative to earnings — could be a bargain, or could signal problems ahead.</li>
        <li><strong>Average P/E</strong>: The S&P 500 historically trades around 15–20x earnings.</li>
      </ul>

      <h3>Trailing vs. Forward P/E</h3>
      <p>The <strong>trailing P/E</strong> uses last year's actual earnings. The <strong>forward P/E</strong> uses analysts' estimates of next year's earnings. Forward P/E is often more relevant but involves uncertainty.</p>

      <h3>Limitations</h3>
      <p>P/E ratios vary widely by industry. Comparing a bank (P/E 10) to a software company (P/E 40) isn't meaningful. Always compare a company's P/E to its <em>own historical range</em> and <em>industry peers</em>.</p>

      <h3>Key Takeaway</h3>
      <p>P/E is a quick sanity check, not a complete valuation. A high P/E isn't automatically bad if the company is growing fast. A low P/E isn't automatically good if earnings are declining.</p>
    `,
  },
  {
    slug: 'market-capitalization',
    title: 'Market Capitalization Explained',
    category: 'Fundamentals',
    readingTime: 4,
    difficulty: 'Beginner',
    icon: '💰',
    excerpt: 'Market cap is how the market values a company in total. Learn what it means and the difference between large-cap, mid-cap, and small-cap stocks.',
    content: `
      <h2>The Total Price Tag of a Company</h2>
      <p><strong>Market capitalization</strong> (or "market cap") is the total market value of a company's outstanding shares. It's the simplest answer to: "How much is this company worth?"</p>

      <h3>The Formula</h3>
      <pre><code>Market Cap = Share Price × Total Shares Outstanding</code></pre>
      <p>If Apple's stock is $190 and there are 15.4 billion shares outstanding, Apple's market cap is roughly <strong>$2.93 trillion</strong>.</p>

      <h3>Market Cap Categories</h3>
      <ul>
        <li><strong>Mega-cap ($200B+)</strong>: Apple, Microsoft, Amazon. The largest and most stable companies.</li>
        <li><strong>Large-cap ($10B–$200B)</strong>: Established companies with proven track records. Lower risk, lower reward.</li>
        <li><strong>Mid-cap ($2B–$10B)</strong>: Companies in a growth phase. Balance of risk and reward.</li>
        <li><strong>Small-cap ($300M–$2B)</strong>: Faster growth potential but significantly more volatile and risky.</li>
        <li><strong>Micro-cap (under $300M)</strong>: Very high risk; limited analyst coverage; can be illiquid.</li>
      </ul>

      <h3>Market Cap vs. Stock Price</h3>
      <p>A high stock price doesn't mean a company is more valuable. If Company A has a $5 share price and 10 billion shares, its market cap is $50 billion. If Company B has a $500 share price and 10 million shares, its market cap is only $5 billion. Market cap, not price, is what matters.</p>

      <h3>Key Takeaway</h3>
      <p>Market cap tells you the size of a company and helps set return expectations. Large-caps are generally safer but grow more slowly. Small-caps can grow much faster but with much higher volatility.</p>
    `,
  },
  {
    slug: 'diversification-and-etfs',
    title: 'Diversification & ETFs',
    category: 'Strategy',
    readingTime: 7,
    difficulty: 'Beginner',
    icon: '🧺',
    excerpt: "Don't put all your eggs in one basket. Learn how diversification reduces risk and how ETFs make it effortless.",
    content: `
      <h2>The Only Free Lunch in Investing</h2>
      <p>Nobel Prize-winning economist Harry Markowitz famously called diversification "the only free lunch in investing." By spreading your money across many different assets, you reduce risk without sacrificing average returns.</p>

      <h3>Why Diversification Works</h3>
      <p>Different companies, sectors, and asset classes don't always move together. When tech stocks fall, healthcare might rise. When US stocks struggle, international markets might outperform. When stocks crash, bonds often hold up.</p>
      <p>By owning a mix of uncorrelated assets, a loss in one area is cushioned by stability (or gains) elsewhere.</p>

      <h3>What Are ETFs?</h3>
      <p>An <strong>Exchange-Traded Fund (ETF)</strong> is a basket of securities that trades on a stock exchange like a single share. By buying one ETF, you can instantly own hundreds or thousands of stocks.</p>

      <h3>Popular ETF Examples</h3>
      <ul>
        <li><strong>SPY</strong> — tracks the S&P 500 (500 largest US companies)</li>
        <li><strong>QQQ</strong> — tracks the NASDAQ-100 (100 largest tech-heavy companies)</li>
        <li><strong>VTI</strong> — tracks the entire US stock market</li>
        <li><strong>VXUS</strong> — tracks international stocks outside the US</li>
        <li><strong>BND</strong> — tracks the total US bond market</li>
      </ul>

      <h3>Index Funds vs. Active Funds</h3>
      <p><strong>Index funds</strong> (including most ETFs) passively track an index and charge very low fees (0.03%–0.20% per year). <strong>Actively managed funds</strong> have human managers picking stocks and charge higher fees (0.5%–2%+). Studies consistently show that most active managers <em>underperform</em> their benchmark index over long periods.</p>

      <h3>Key Takeaway</h3>
      <p>For most students and beginners, a simple diversified ETF portfolio — like a total US market fund plus an international fund — is the most evidence-backed path to long-term wealth. Keep fees low, stay diversified, and be patient.</p>
    `,
  },
  {
    slug: 'reading-a-stock-chart',
    title: 'Reading a Stock Chart',
    category: 'Technical Analysis',
    readingTime: 6,
    difficulty: 'Intermediate',
    icon: '📊',
    excerpt: 'Learn how to read candlestick charts, understand support and resistance, and spot key trend patterns.',
    content: `
      <h2>Decoding the Language of Charts</h2>
      <p>Stock charts visualize the history of price and volume over time. Learning to read them helps you understand what's been happening with a stock and identify potential trading opportunities.</p>

      <h3>The Basic Line Chart</h3>
      <p>The simplest chart plots the <strong>closing price</strong> over time as a connected line. It's great for seeing the overall trend but loses information about what happened <em>within</em> each day.</p>

      <h3>Candlestick Charts</h3>
      <p>Professional traders use <strong>candlestick charts</strong>. Each "candle" represents one time period and shows four prices: Open, High, Low, Close (OHLC).</p>
      <ul>
        <li>The <strong>body</strong> (thick part) spans from open to close.</li>
        <li>The <strong>wicks</strong> (thin lines) show the high and low of the period.</li>
        <li>A <strong>green/white candle</strong> means the price closed <em>higher</em> than it opened.</li>
        <li>A <strong>red/black candle</strong> means the price closed <em>lower</em> than it opened.</li>
      </ul>

      <h3>Support and Resistance</h3>
      <p><strong>Support</strong> is a price level where a stock has historically bounced upward — lots of buyers step in at that price. <strong>Resistance</strong> is a level where the stock repeatedly stalls or reverses — sellers become active at that price.</p>

      <h3>Volume</h3>
      <p>Always check <strong>volume</strong> — the number of shares traded. A price move on <em>high volume</em> is more significant than the same move on low volume. Volume confirms the conviction behind a move.</p>

      <h3>Moving Averages</h3>
      <p>A <strong>moving average (MA)</strong> smooths price data by averaging it over a period. The <strong>50-day MA</strong> and <strong>200-day MA</strong> are widely watched. When the 50-day crosses above the 200-day, it's called a <em>golden cross</em> (bullish signal). The opposite is a <em>death cross</em> (bearish signal).</p>

      <h3>Key Takeaway</h3>
      <p>Charts show you what has happened, not what will happen. They're most useful when combined with fundamental analysis. Focus first on the trend: is the stock making higher highs and higher lows (uptrend) or lower highs and lower lows (downtrend)?</p>
    `,
  },
  {
    slug: 'what-are-market-indices',
    title: "What Are Market Indices?",
    category: 'Fundamentals',
    readingTime: 5,
    difficulty: 'Beginner',
    icon: '🌐',
    excerpt: 'The S&P 500, NASDAQ, and Dow Jones are referenced daily in financial news. Learn what they actually measure and why they matter.',
    content: `
      <h2>Measuring the Whole Market</h2>
      <p>A <strong>stock market index</strong> is a calculated number that tracks the combined performance of a group of stocks. Instead of looking at thousands of individual stocks, you can check one number to understand how the overall market is doing.</p>

      <h3>The S&P 500</h3>
      <p>The <strong>S&P 500</strong> tracks the 500 largest publicly traded US companies by market cap. It's the most widely used benchmark for the US stock market. If someone says "the market is up 1% today," they almost always mean the S&P 500. Holdings include Apple, Microsoft, Amazon, and 497 others.</p>

      <h3>The NASDAQ Composite</h3>
      <p>The <strong>NASDAQ Composite</strong> includes over 3,000 companies listed on the NASDAQ exchange, which is heavily weighted toward technology. It's more volatile than the S&P 500 because tech stocks experience bigger swings.</p>

      <h3>The Dow Jones Industrial Average (DJIA)</h3>
      <p>The <strong>Dow</strong> tracks just 30 large "blue chip" US companies like Boeing, Goldman Sachs, and Coca-Cola. Unlike the S&P 500 (which is weighted by market cap), the Dow is <strong>price-weighted</strong> — a $500 stock has 5x the influence of a $100 stock, regardless of company size. This makes it a less reliable benchmark than the S&P 500.</p>

      <h3>The Russell 2000</h3>
      <p>The <strong>Russell 2000</strong> tracks 2,000 small-cap US companies. It's used as the benchmark for small-cap stock performance and often leads the broader market in both bull and bear phases.</p>

      <h3>Why Indices Matter to You</h3>
      <p>Indices let you invest in the whole market through ETFs like <strong>SPY</strong> (S&P 500) or <strong>QQQ</strong> (NASDAQ-100). Rather than picking individual stocks, you can match the market's return with minimal effort.</p>

      <h3>Key Takeaway</h3>
      <p>Indices are the scoreboard of the stock market. The S&P 500 is the most important one to track. Owning an index fund that tracks it is one of the simplest and most effective investment strategies available.</p>
    `,
  },
  {
    slug: 'dollar-cost-averaging',
    title: 'Dollar-Cost Averaging',
    category: 'Strategy',
    readingTime: 5,
    difficulty: 'Beginner',
    icon: '🗓️',
    excerpt: "Trying to time the market is a losers game. Learn how dollar-cost averaging removes emotion from investing and builds wealth systematically.",
    content: `
      <h2>Investing Without Trying to Time the Market</h2>
      <p><strong>Dollar-cost averaging (DCA)</strong> is the practice of investing a fixed dollar amount at regular intervals — say, $100 every month — regardless of what the market is doing. It's one of the most beginner-friendly and psychologically sustainable investment strategies.</p>

      <h3>How It Works</h3>
      <p>When prices are <strong>high</strong>, your fixed $100 buys <em>fewer</em> shares. When prices are <strong>low</strong>, your $100 buys <em>more</em> shares. Over time, this averages out your cost per share and reduces the impact of any single bad entry point.</p>

      <h3>Example</h3>
      <table>
        <tr><th>Month</th><th>Price</th><th>Invested</th><th>Shares Bought</th></tr>
        <tr><td>January</td><td>$100</td><td>$100</td><td>1.00</td></tr>
        <tr><td>February</td><td>$80</td><td>$100</td><td>1.25</td></tr>
        <tr><td>March</td><td>$120</td><td>$100</td><td>0.83</td></tr>
        <tr><td>April</td><td>$90</td><td>$100</td><td>1.11</td></tr>
      </table>
      <p>Total invested: $400. Total shares: 4.19. Average cost per share: <strong>$95.47</strong> — even though average price was $97.50. DCA gives you a lower average cost.</p>

      <h3>Why DCA Beats Trying to Time the Market</h3>
      <p>Study after study shows that even professional fund managers <em>cannot consistently</em> predict market peaks and troughs. By investing regularly, you remove the impossible challenge of picking the "perfect" moment. You invest mechanically — on a schedule, not based on emotion or news.</p>

      <h3>Best Approach for Students</h3>
      <p>Set up an automatic investment each month into a low-cost index ETF (like SPY or VTI). Start with whatever you can afford — even $25/month. The habit matters more than the amount early on. Time in the market consistently beats timing the market.</p>

      <h3>Key Takeaway</h3>
      <p>DCA isn't about maximizing returns — it's about ensuring you actually <em>stay invested</em> through market cycles. Consistent investing in diversified, low-cost index funds over decades is the most reliable path to building significant wealth.</p>
    `,
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find(l => l.slug === slug)
}
