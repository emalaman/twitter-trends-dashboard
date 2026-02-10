const fs = require('fs');

function formatNumber(num) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num?.toLocaleString() || '0';
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function generateHTML(data) {
  const { generatedAt, trends, totalCount, source } = data;
  const lastUpdate = new Date(generatedAt).toLocaleString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🐦 X (Twitter) Trending Topics</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            x: {
              black: '#000000',
              blue: '#1DA1F2',
            },
            dark: {
              900: '#0a0a0f',
              800: '#111118',
              700: '#1a1a24',
            }
          }
        }
      }
    }
  </script>
  <style>
    body {
      background-color: #0a0a0f;
      color: #e5e7eb;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
      transition: background-color 0.3s, color 0.3s;
    }
    .card-hover {
      transition: all 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(29, 161, 242, 0.15);
    }
  </style>
</head>
<body class="min-h-screen bg-dark-900">
  <div class="container mx-auto px-4 py-8 max-w-4xl">
    <!-- Header -->
    <header class="mb-10 text-center">
      <h1 class="text-4xl md:text-5xl font-bold mb-2 text-x-blue">
        🐦 X Trending Topics
      </h1>
      <p class="text-gray-400 text-lg">
        Top ${totalCount} trends today · Updated ${lastUpdate}
        ${source ? ` · Source: ${source}` : ''}
      </p>
      <div class="mt-4 flex justify-center gap-4 flex-wrap">
        <button onclick="location.reload()" class="px-4 py-2 bg-x-blue/20 border border-x-blue/50 rounded-lg hover:bg-x-blue/30 transition text-x-blue">
          🔄 Refresh now
        </button>
      </div>
    </header>

    <!-- Trends List -->
    <div class="space-y-3">
      ${trends.map((trend, idx) => `
      <article class="bg-dark-800 rounded-xl p-4 border border-dark-700 card-hover cursor-pointer hover:bg-dark-700 transition" onclick="window.open('https://twitter.com/search?q=${encodeURIComponent(trend.name)}', '_blank')">
        <div class="flex items-center gap-4">
          <div class="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-dark-700 rounded-full text-gray-400 font-bold text-sm">
            ${idx + 1}
          </div>
          <div class="flex-grow min-w-0">
            <h3 class="text-lg font-bold text-white truncate">${trend.name}</h3>
            <p class="text-sm text-gray-400">
              ${formatNumber(trend.tweet_volume)} posts · ${formatTimeAgo(trend.created_at)}
            </p>
          </div>
          <div class="flex-shrink-0">
            <span class="px-3 py-1 bg-x-blue/20 border border-x-blue/30 rounded-full text-x-blue text-sm font-semibold">
              Trending
            </span>
          </div>
        </div>
      </article>
    `).join('')}
    </div>

    ${totalCount === 0 ? `
    <div class="text-center py-20">
      <div class="text-6xl mb-4">🤔</div>
      <h3 class="text-xl font-bold text-gray-300 mb-2">No trending topics available</h3>
      <p class="text-gray-500">Check back later or verify API credentials.</p>
    </div>
    ` : ''}
  </div>

  <footer class="text-center py-8 text-gray-500 text-sm mt-12 border-t border-dark-800">
    Data from X (Twitter) API · Auto-refresh every 5 minutes · Made by EmilIA
  </footer>

  <script>
    // Auto-refresh every 5 minutes
    setTimeout(() => location.reload(), 5 * 60 * 1000);
  </script>
</body>
</html>`;
}

// Standalone generation
if (require.main === module) {
  const data = JSON.parse(fs.readFileSync('twitter-trends.json', 'utf8'));
  const html = generateHTML(data);
  fs.writeFileSync('index.html', html);
  console.log('✅ index.html generated');
}

module.exports = { generateHTML, formatNumber, formatTimeAgo };