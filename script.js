// Particle Animation System
class ParticleSystem {
  constructor() {
    this.canvas = document.getElementById('particleCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 2 + 1,
        speedX: Math.random() * 0.5 - 0.25,
        speedY: Math.random() * 0.5 - 0.25,
        opacity: Math.random() * 0.5
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(particle => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      
      if (particle.x < 0 || particle.x > this.canvas.width) particle.speedX *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.speedY *= -1;
      
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
      this.ctx.fill();
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize particle system
new ParticleSystem();

// Update time and date
function updateDateTime() {
  const now = new Date();
  
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  document.getElementById('currentTime').textContent = timeStr;
  document.getElementById('currentDate').textContent = dateStr;
}

setInterval(updateDateTime, 1000);
updateDateTime();

// Weather quotes database
const weatherQuotes = [
  "Wherever you go, no matter what the weather, always bring your own sunshine.",
  "The weather is perfect when you're with someone who makes your heart feel sunny.",
  "Some people feel the rain. Others just get wet.",
  "Sunshine is delicious, rain is refreshing, wind braces us up, snow is exhilarating.",
  "There's no such thing as bad weather, only unsuitable clothing.",
  "Weather is a great metaphor for life - sometimes it's calm, sometimes it's stormy.",
  "Clouds come floating into my life, no longer to carry rain or usher storm, but to add color to my sunset sky."
];

// Popular cities for suggestions
const popularCities = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai', 'Singapore', 'Hong Kong', 'Berlin', 'Moscow'];

// Weather suggestions based on conditions
function getWeatherSuggestion(weather) {
  const temp = weather.temperature;
  const desc = weather.description.toLowerCase();
  
  if (desc.includes('rain')) {
    return "Don't forget your umbrella! ☔";
  } else if (desc.includes('clear') && temp > 25) {
    return "Perfect day for sunglasses and sunscreen! 😎";
  } else if (temp < 10) {
    return "Bundle up! It's chilly outside 🧣";
  } else if (desc.includes('snow')) {
    return "Time for snowman building! ☃️";
  } else if (desc.includes('cloud')) {
    return "Good day for a coffee and a book ☕";
  } else {
    return "Enjoy the beautiful weather! 🌤️";
  }
}

// Main weather function
async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const resultDiv = document.getElementById('result');

  if (!city) {
    showToast('Please enter a city name', 'error');
    return;
  }

  showLoading();

  try {
    // For demo purposes, using mock data since backend is not available
    // In production, replace with actual API call
    const mockData = {
      city: city,
      temperature: Math.floor(Math.random() * 35) + 5,
      feels_like: Math.floor(Math.random() * 35) + 3,
      temp_min: Math.floor(Math.random() * 30) + 2,
      temp_max: Math.floor(Math.random() * 35) + 8,
      humidity: Math.floor(Math.random() * 70) + 20,
      pressure: Math.floor(Math.random() * 30) + 990,
      wind_speed: Math.floor(Math.random() * 10) + 1,
      description: ['clear sky', 'few clouds', 'scattered clouds', 'broken clouds', 'shower rain', 'rain', 'thunderstorm', 'snow', 'mist'][Math.floor(Math.random() * 9)]
    };

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    displayWeatherData(mockData);
    
    // Update quote and suggestion
    document.getElementById('weatherQuote').textContent = 
      weatherQuotes[Math.floor(Math.random() * weatherQuotes.length)];
    document.getElementById('weatherSuggestion').textContent = 
      getWeatherSuggestion(mockData);
    
    showToast(`Weather updated for ${mockData.city}`, 'success');

  } catch (err) {
    console.error('Client Error:', err);
    showToast('Connection error. Please try again.', 'error');
    showError('Failed to connect to weather service');
  }
}

// Quick search function
function quickSearch(city) {
  document.getElementById('cityInput').value = city;
  getWeather();
}

// Loading state
function showLoading() {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <div class="loading-container">
      <div class="loader"></div>
      <div class="loader-pulse"></div>
      <p style="color: rgba(255,255,255,0.8); font-size: 1.2rem;">Fetching weather data...</p>
      <p style="color: rgba(255,255,255,0.5); margin-top: 10px;">Please wait a moment</p>
    </div>
  `;
}

// Error display
function showError(message) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = `
    <div class="empty-state" style="border-color: rgba(255, 100, 100, 0.3);">
      <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #ff6b6b; margin-bottom: 20px;"></i>
      <h2 style="color: #ff6b6b;">Oops! Something went wrong</h2>
      <p style="color: rgba(255, 255, 255, 0.7);">${message}</p>
      <button onclick="getWeather()" class="search-btn" style="margin-top: 20px; display: inline-flex;">
        <i class="fas fa-redo-alt"></i> Try Again
      </button>
    </div>
  `;
}

// Toast notification
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'info-circle';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'exclamation-circle';
  
  toast.innerHTML = `
    <i class="fas fa-${icon}"></i>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s reverse';
    setTimeout(() => {
      if (container.contains(toast)) {
        container.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

// Weather icon mapping
function getWeatherIcon(description) {
  const desc = description.toLowerCase();
  if (desc.includes('clear')) return 'fa-sun';
  if (desc.includes('cloud')) return 'fa-cloud';
  if (desc.includes('rain')) return 'fa-cloud-rain';
  if (desc.includes('snow')) return 'fa-snowflake';
  if (desc.includes('thunder')) return 'fa-cloud-bolt';
  if (desc.includes('drizzle')) return 'fa-cloud-rain';
  if (desc.includes('mist') || desc.includes('fog')) return 'fa-smog';
  if (desc.includes('wind')) return 'fa-wind';
  return 'fa-cloud-sun';
}

// Display weather data
function displayWeatherData(data) {
  const resultDiv = document.getElementById('result');
  const weatherIcon = getWeatherIcon(data.description);
  const cityName = data.city.split(',').map(part => part.trim())[0];
  
  resultDiv.innerHTML = `
    <div class="weather-card">
      <div class="city-header">
        <i class="fas fa-map-pin"></i>
        <h2>${cityName}</h2>
      </div>
      
      <div class="weather-grid">
        <div class="weather-main-card">
          <div class="temp-display">
            <div class="main-temp">${data.temperature}°C</div>
            <div class="feels-like">Feels like ${data.feels_like}°C</div>
          </div>
          <div>
            <div class="weather-icon-large">
              <i class="fas ${weatherIcon}"></i>
            </div>
            <div class="weather-description">${data.description}</div>
          </div>
        </div>
        
        <div class="detail-card">
          <i class="fas fa-temperature-low detail-icon"></i>
          <div class="detail-label">Minimum Temperature</div>
          <div class="detail-value">${data.temp_min}°C</div>
        </div>
        
        <div class="detail-card">
          <i class="fas fa-temperature-high detail-icon"></i>
          <div class="detail-label">Maximum Temperature</div>
          <div class="detail-value">${data.temp_max}°C</div>
        </div>
        
        <div class="detail-card">
          <i class="fas fa-tint detail-icon"></i>
          <div class="detail-label">Humidity</div>
          <div class="detail-value">${data.humidity}%</div>
        </div>
        
        <div class="detail-card">
          <i class="fas fa-compress-alt detail-icon"></i>
          <div class="detail-label">Pressure</div>
          <div class="detail-value">${data.pressure} hPa</div>
        </div>
        
        <div class="detail-card">
          <i class="fas fa-wind detail-icon"></i>
          <div class="detail-label">Wind Speed</div>
          <div class="detail-value">${data.wind_speed} m/s</div>
        </div>
        
        <div class="detail-card">
          <i class="fas fa-sun detail-icon"></i>
          <div class="detail-label">UV Index</div>
          <div class="detail-value">--</div>
        </div>
      </div>
    </div>
  `;
}

// Enter key support
document.getElementById('cityInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    getWeather();
  }
});

// City suggestions
document.getElementById('cityInput').addEventListener('input', function(e) {
  const value = e.target.value.toLowerCase();
  if (value.length < 2) {
    document.getElementById('searchSuggestions').innerHTML = '';
    return;
  }
  
  const suggestions = popularCities.filter(city => 
    city.toLowerCase().includes(value)
  );
  
  if (suggestions.length > 0) {
    const html = suggestions.map(city => 
      `<div onclick="quickSearch('${city}')">${city}</div>`
    ).join('');
    document.getElementById('searchSuggestions').innerHTML = html;
  } else {
    document.getElementById('searchSuggestions').innerHTML = '';
  }
});

// Hide suggestions when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.search-container')) {
    document.getElementById('searchSuggestions').innerHTML = '';
  }
});

// Initialize with a default quote
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('weatherQuote').textContent = 
    weatherQuotes[Math.floor(Math.random() * weatherQuotes.length)];
});