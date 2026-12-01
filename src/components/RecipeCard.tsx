import genColor from "./../assets/General-Recipe.png";
import type { Recipe } from "@/data/recipes";
import styles from "./RecipeCard.module.css";
import { TagList } from "./TagList";
import { Dumbbell } from "lucide-react";

type Props = {
  recipe: Recipe;
};

export function RecipeCard({ recipe }: Props) {
  let effortCol = "white";
  switch (recipe.effort) {
    case "chill":
      effortCol = "green";
      break;
    case "normal":
      effortCol = "yellow";
      break;
    case "hard":
      effortCol = "red";
      break;
  }

  return (
    <article className={styles.card}>        
    <Dumbbell size={13} color={effortCol} />
      <img className={styles.image} src={genColor} alt="" />
      <div className={styles.body}>
        <h2 className={styles.title}>{recipe.title}</h2>
        <TagList tags={recipe.tag} />
      </div>
    </article>
  );
}
