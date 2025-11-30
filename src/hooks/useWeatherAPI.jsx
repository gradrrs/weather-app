import { useState, useEffect } from 'react'

export const useWeatherAPI = (city) => {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!city) return

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const API_KEY = '48ca4c911127a63397ac6eabab73e069'
        
        const normalizedCity = normalizeCityName(city)
        
        const currentResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${normalizedCity}&units=metric&appid=${API_KEY}&lang=ru`
        )
        
        if (!currentResponse.ok) {
          throw new Error('Город не найден')
        }
        
        const currentData = await currentResponse.json()
        
        const forecastResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?q=${normalizedCity}&units=metric&appid=${API_KEY}&lang=ru`
        )
        
        const forecastData = await forecastResponse.json()
        
        const currentWeather = {
          temperature: Math.round(currentData.main.temp),
          description: currentData.weather[0].description,
          icon: getWeatherIcon(currentData.weather[0].main),
          humidity: currentData.main.humidity,
          wind: currentData.wind.speed,
          feelsLike: Math.round(currentData.main.feels_like),
          pressure: currentData.main.pressure,
          cityName: currentData.name 
        }
        
        const dailyForecast = processForecastData(forecastData.list)
        
        setWeather(currentWeather)
        setForecast(dailyForecast)
      } catch (err) {
        setError(err.message)
        setWeather(null)
        setForecast([])
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [city])

  return { weather, forecast, loading, error }
}



const normalizeCityName = (city) => {
  const cityMappings = {
    'москва': 'Moscow',
    'мск': 'Moscow',
    'санкт-петербург': 'Saint Petersburg',
    'спб': 'Saint Petersburg',
    'питер': 'Saint Petersburg',
    'нью-йорк': 'New York',
    'нью йорк': 'New York',
    'ньюйорк': 'New York',
    'лондон': 'London',
    'париж': 'Paris',
    'берлин': 'Berlin',
    'киев': 'Kyiv',
    'минск': 'Minsk'
  }
  
  const lowerCity = city.toLowerCase().trim()
  
  if (cityMappings[lowerCity]) {
    return cityMappings[lowerCity]
  }
  
  return city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()
}

const getWeatherIcon = (weatherMain) => {
  const icons = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Fog: '🌫️',
    Smoke: '🌫️',
    Haze: '🌫️',
    Dust: '🌫️',
    Sand: '🌫️',
    Ash: '🌫️',
    Squall: '💨',
    Tornado: '🌪️'
  }
  return icons[weatherMain] || '🌈'
}

const processForecastData = (forecastList) => {
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
  const dailyData = {}
  
  forecastList.forEach(item => {
    const date = new Date(item.dt * 1000)
    const dayKey = date.toDateString()
    
    if (!dailyData[dayKey]) {
      dailyData[dayKey] = {
        date,
        temps: [],
        icons: [],
        descriptions: []
      }
    }
    
    dailyData[dayKey].temps.push(item.main.temp)
    dailyData[dayKey].icons.push(item.weather[0].main)
    dailyData[dayKey].descriptions.push(item.weather[0].description)
  })
  
  const result = Object.values(dailyData)
    .slice(0, 5)
    .map((day, index) => {
      const avgTemp = Math.round(day.temps.reduce((a, b) => a + b) / day.temps.length)
      const mostFrequentIcon = getMostFrequent(day.icons)
      
      return {
        day: index === 0 ? 'Сегодня' : days[day.date.getDay()],
        temp: avgTemp,
        icon: getWeatherIcon(mostFrequentIcon),
        description: day.descriptions[0]
      }
    })
  
  return result
}

const getMostFrequent = (arr) => {
  const frequency = {}
  let maxCount = 0
  let mostFrequent = arr[0]
  
  arr.forEach(item => {
    frequency[item] = (frequency[item] || 0) + 1
    if (frequency[item] > maxCount) {
      maxCount = frequency[item]
      mostFrequent = item
    }
  })
  
  return mostFrequent
}