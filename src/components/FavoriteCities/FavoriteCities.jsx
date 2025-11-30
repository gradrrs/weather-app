import styles from './FavoriteCities.module.css'

export const FavoriteCities = ({ favorites, onCitySelect, onRemoveFavorite }) => {
  if (favorites.length === 0) return null

  return (
    <div className={styles.favorites}>
      <h3>Избранные города</h3>
      <div className={styles.favoritesList}>
        {favorites.map((city, index) => (
          <div key={index} className={styles.favoriteItem}>
            <button 
              className={styles.cityBtn}
              onClick={() => onCitySelect(city)}
            >
              {city}
            </button>
            <button 
              className={styles.removeBtn}
              onClick={() => onRemoveFavorite(city)}
              title="Удалить из избранного"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}