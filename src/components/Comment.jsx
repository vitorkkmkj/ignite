import { ThumbsUp, Trash } from 'phosphor-react';
import styles from './Comment.module.css';
import Avatar from './Avatar';

export function Comment() {
  return (
    <div className={styles.comment}>
      <Avatar hasBorder={false} src="https://i.pinimg.com/1200x/cc/01/38/cc0138e79b284728af02b7d6e01dee19.jpg" alt="" />

      <div className={styles.commentBox}>
        <div className={styles.commentContent}>
          <header>
            <div className={styles.authorAndTime}>
              <strong>Diego Fernandes</strong>
              <time title="11 de Maio ás 08:30h" datetime="2022-05-11 08:13:30"> 
                Publicado há 1h
              </time>
            </div>

            <button title="Deletar comentário">
              <Trash size={24} />
            </button>
          </header>

          <p>Muito bom Devon, parabéns!!</p>
        </div>

        <footer>
          <button>
               <ThumbsUp />
               Aplaudir <span>20</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
