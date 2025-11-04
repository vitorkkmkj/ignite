import Avatar from './Avatar';
import { Comment } from './Comment';
import styles from './Post.module.css';

export function Post(props) {


  console.log(props)
  return (
    <>
      <article className={styles.post}>
        <header>
          <div className={styles.author}>
            <Avatar
              src="https://i.pinimg.com/1200x/13/91/8d/13918dc65da4e5fd58077a917c4f750b.jpg"
              alt=""
            />
            <div className={styles.authorInfo}>
   
              <span>seloko mano</span>
            </div>
          </div>

          <time title="11 de maio 08:13" datetime="2022-09-11">
            Publicado há 1hr
          </time>
        </header>

        <div className={styles.content}>
          <p>Fala galeraa 👋</p>
          <p>
            Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O
            nome do projeto é DoctorCare 🚀
          </p>
          <p>
            <a href="">jane.design/doctorcare</a>👉{' '}
          </p>
        </div>

        <form className={styles.commentForm}>
          <strong>Deixe seu feedback</strong>
          <textarea placeholder="Deixe um comentário" />

          <footer>
            <button type="submit">Publicar</button>
          </footer>
        </form>

        <div className={styles.commentList}>
          <Comment />
          <Comment />
          <Comment />
        </div>
      </article>
    </>
  );
}
