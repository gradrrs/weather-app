import { useState } from 'react'
import styles from './App.module.css'
import { SearchBar } from './components/SearchBar/SearchBar'
import { Forecast } from './components/Forecast/Forecast'
import { FavoriteCities } from './components/FavoriteCities/FavoriteCities'
import { useWeatherAPI } from './hooks/useWeatherAPI'
import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  const [city, setCity] = useState('Moscow')
  const [theme, setTheme] = useState('light')
  const [favorites, setFavorites] = useLocalStorage('weatherFavorites', [])
  const { weather, forecast, loading, error } = useWeatherAPI(city)

  const handleSearch = (cityName) => {
    setCity(cityName)
  }

  const handleAddToFavorites = () => {
    if (city && !favorites.includes(city)) {
      setFavorites(prev => [...prev, city])
    }
  }

  const handleRemoveFavorite = (cityToRemove) => {
    setFavorites(prev => prev.filter(c => c !== cityToRemove))
  }

  const handleCitySelect = (selectedCity) => {
    setCity(selectedCity)
  }

  const isFavorite = favorites.includes(city)

  return (
    <div className={`${styles.app} ${styles[theme]}`}>
      <header className={styles.header}>
        <h1>🌤️ Weather App</h1>
        <button 
          className={styles.themeBtn}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <SearchBar onSearch={handleSearch} />
          
          {loading && <div className={styles.loading}>Загрузка...</div>}
          
          {error && (
            <div className={styles.error}>
              Ошибка: {error}
            </div>
          )}
          
          {weather && !loading && (
            <>
              <div className={styles.cityHeader}>
                <h2>Погода в {`${city.slice(0, city.length - 1)}е`}</h2>
                <button 
                  className={`${styles.favoriteBtn} ${isFavorite ? styles.favorited : ''}`}
                  onClick={handleAddToFavorites}
                  disabled={isFavorite}
                >
                  {isFavorite ? '★' : '☆'}
                </button>
              </div>
              
              <div className={styles.weatherInfo}>
                <div className={styles.icon}>{weather.icon}</div>
                <div className={styles.temp}>{weather.temperature}°C</div>
                <div className={styles.desc}>
                  {weather.description}
                </div>
                <div className={styles.details}>
                  <div>Ощущается как: {weather.feelsLike}°C</div>
                  <div>Влажность: {weather.humidity}%</div>
                  <div>Ветер: {weather.wind} м/с</div>
                </div>
                <div className={styles.details}>
                  <div>🌡️ Ощущается как: {weather.feelsLike}°C</div>
                  <div>💧 Влажность: {weather.humidity}%</div>
                  <div>💨 Ветер: {weather.wind} м/с</div>
                  <div>📊 Давление: {weather.pressure} гПа</div>
                </div>
              </div>
              
              <Forecast forecast={forecast} />
              <FavoriteCities 
                favorites={favorites}
                onCitySelect={handleCitySelect}
                onRemoveFavorite={handleRemoveFavorite}
              />
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export default App