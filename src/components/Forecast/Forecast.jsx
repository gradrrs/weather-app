import styles from './Forecast.module.css'

export const Forecast = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null

  return (
    <div className={styles.forecast}>
      <h3>Прогноз на 5 дней</h3>
      <div className={styles.forecastList}>
        {forecast.map((day, index) => (
          <div key={index} className={styles.forecastItem}>
            <div className={styles.day}>{day.day}</div>
            <div className={styles.icon}>{day.icon}</div>
            <div className={styles.temp}>{day.temp}°C</div>
            <div className={styles.desc}>{day.description}</div>
          </div>
        ))}
      </div>
    </div>
  )
}