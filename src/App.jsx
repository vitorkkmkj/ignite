import { Header } from './components/Header';
import { Post } from './components/Post.jsx';
import { Sidebar } from './components/Sidebar';
import './global.css';
import styles from './App.module.css';

const posts = [
  {
    id: 1,
    author: {
      avatarUrl: '',
      name: 'Jv do corre dobrado',
      role: 'Aviaozinho'
    },
    content: [
      { type: 'paragraph', content: 'eae bocadas' },
      { type: 'paragraph', content: 'eae bocadas' },
      { type: 'link', content: 'eae bocadas' }
    ],
    publishedAt: new Date('2025-02-11 21:50:00')
  }
];
export function App() {
  return (
    <>
      <Header />


      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map(post => {
            return (<Post
                author={post.author}
                content={post.content}
            />)
          })}
        </main>
      </div>
    </>
  );
}
