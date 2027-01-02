(function () {
  let currentUnit = 'C';
  let citiesData = null;
  let isLoading = false;

  const cardsContainer = document.getElementById('cards-container');
  const unitCBtn = document.getElementById('unit-c');
  const unitFBtn = document.getElementById('unit-f');
  const refreshBtn = document.getElementById('refresh-btn');
  const errorBanner = document.getElementById('error-banner');
  const errorMessage = document.getElementById('error-message');
  const retryBtn = document.getElementById('retry-btn');
  const lastUpdated = document.getElementById('last-updated');

  function formatDateTime(isoString) {
    if (!isoString) {
      return '';
    }
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleString();
  }

  function renderSkeletons() {
    cardsContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const skeleton = document.createElement('div');
      skeleton.className = 'skeleton-card';
      skeleton.setAttribute('aria-hidden', 'true');
      skeleton.innerHTML = `
        <div class="card-header">
          <div style="width: 100%;">
            <div class="skeleton-line skeleton-title"></div>
            <div class="skeleton-line skeleton-subtitle"></div>
          </div>
        </div>
        <div class="card-body">
          <div class="skeleton-line skeleton-temp"></div>
          <div class="skeleton-line skeleton-time"></div>
        </div>
      `;
      cardsContainer.appendChild(skeleton);
    }
  }

  function hideError() {
    if (errorBanner) {
      errorBanner.hidden = true;
      errorBanner.style.display = 'none';
    }
  }

  function showError(msg) {
    if (errorBanner && errorMessage) {
      errorMessage.textContent = msg || 'Unable to load temperature data.';
      errorBanner.hidden = false;
      errorBanner.style.display = 'flex';
    }
  }

  function renderCards(cities, unit) {
    if (!cities || !Array.isArray(cities)) {
      return;
    }

    cardsContainer.innerHTML = '';

    cities.forEach(function (city) {
      const card = document.createElement('article');
      card.className = 'city-card';
      card.setAttribute('data-city-id', city.id);

      const tempValue = unit === 'C' ? city.temperatureC : city.temperatureF;
      const unitSymbol = unit === 'C' ? '°C' : '°F';
      const formattedDateTime = formatDateTime(city.updatedAt);

      card.innerHTML = `
        <div class="card-header">
          <div>
            <h2 class="city-name">${city.name}</h2>
            <span class="city-country">${city.country}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="temp-reading">
            <span class="temp-value">${tempValue}</span>
            <span class="temp-unit">${unitSymbol}</span>
          </div>
          <div class="temp-timestamp">
            <time class="temp-time" datetime="${city.updatedAt}">${formattedDateTime}</time>
          </div>
        </div>
      `;
      cardsContainer.appendChild(card);
    });

    if (cities.length > 0 && cities[0].updatedAt && lastUpdated) {
      const date = new Date(cities[0].updatedAt);
      lastUpdated.textContent = 'Last updated: ' + date.toLocaleString();
    }
  }

  function setUnit(newUnit) {
    if (currentUnit === newUnit) {
      return;
    }
    currentUnit = newUnit;

    if (currentUnit === 'C') {
      unitCBtn.classList.add('active');
      unitCBtn.setAttribute('aria-pressed', 'true');
      unitFBtn.classList.remove('active');
      unitFBtn.setAttribute('aria-pressed', 'false');
    } else {
      unitFBtn.classList.add('active');
      unitFBtn.setAttribute('aria-pressed', 'true');
      unitCBtn.classList.remove('active');
      unitCBtn.setAttribute('aria-pressed', 'false');
    }

    if (citiesData) {
      renderCards(citiesData, currentUnit);
    }
  }

  async function fetchTemperatures() {
    if (isLoading) {
      return;
    }

    isLoading = true;
    hideError();
    if (refreshBtn) {
      refreshBtn.disabled = true;
    }

    if (!citiesData) {
      renderSkeletons();
    }

    try {
      const response = await fetch('/api/temperatures');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      citiesData = data;
      renderCards(citiesData, currentUnit);
    } catch (err) {
      console.error('Failed to load temperatures:', err);
      showError('Unable to load temperature data. Please check your connection.');
    } finally {
      isLoading = false;
      if (refreshBtn) {
        refreshBtn.disabled = false;
      }
    }
  }

  unitCBtn.addEventListener('click', function () {
    setUnit('C');
  });

  unitFBtn.addEventListener('click', function () {
    setUnit('F');
  });

  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      fetchTemperatures();
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      fetchTemperatures();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    fetchTemperatures();
  });
})();
