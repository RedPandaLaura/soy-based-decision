import styles from './TagList.module.css'

type Props = { tags: string[] | undefined }

export function TagList({ tags }: Props) {
    if (!tags || tags.length === 0) return null
    
    return (
    <ul className={styles.list} role="list">
      {tags.map(tag => (
        <li key={tag} className={styles.tag}>{tag}</li>
      ))}
    </ul>
  )
}
