import { recipes } from '@/data/recipes'
import { RecipeCard } from '@/components/RecipeCard'
import styles from './Home.module.css'

export function Home() {
  return (
    <ul className={styles.list} role="list">
      {recipes.map(recipe => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  )
}
