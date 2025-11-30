import { useState } from 'react'
import styles from './SearchBar.module.css'



export const SearchBar = ({onSearch}) => {
    const [query, setQuery] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (query.trim()){
            onSearch(query.trim())
            setQuery('')
        }
    }

    return (
        <form className={styles.searchForm} onSubmit={handleSubmit}>
            <input type="text" value={query} 
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Введи город'
            className={styles.searchInput}
            />
            <button type='submit' className={styles.searchButton}>Искать</button>

        </form>
    )
}