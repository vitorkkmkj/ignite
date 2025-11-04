import { PencilLine } from 'phosphor-react';

import styles from './Sidebar.module.css';
import Avatar from './Avatar';

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <img
        className={styles.cover}
        src="https://i.pinimg.com/736x/28/dc/6b/28dc6b189925815554af54ae2015b093.jpg"
        alt=""
      />


      <div className={styles.profile}>
        <Avatar src="https://i.pinimg.com/736x/7b/a6/f7/7ba6f766890d974fffaa100a6fd01f99.jpg"/>
      
        <strong>Jv</strong>
        <span>Web developer</span>

        <footer>
          <a href="#">
            <PencilLine size={20} />
            Editar seu perfil
          </a>
        </footer>
      </div>
    </aside>
  );
}
