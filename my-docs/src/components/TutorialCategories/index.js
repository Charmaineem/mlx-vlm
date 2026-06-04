import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const categories = [
  {
    icon: '📝',
    title: 'Text',
    description:
      'Extract, recognize, and process text from images using OCR and vision-language models.',
    href: '/docs/category/text',
  },
  {
    icon: '🖼️',
    title: 'Image',
    description:
      'Detect objects, generate images, and understand visual scenes with multimodal models.',
    href: '/docs/category/image',
  },
  {
    icon: '🎥',
    title: 'Video',
    description:
      'Analyze and describe video content frame-by-frame, all running locally on Apple silicon.',
    href: '/docs/category/video',
  },
];

export default function TutorialCategories() {
  return (
    <section className={styles.grid}>
      {categories.map((cat) => (
        <Link key={cat.title} className={styles.card} to={cat.href}>
          <span className={styles.icon}>{cat.icon}</span>
          <h3 className={styles.title}>{cat.title}</h3>
          <p className={styles.description}>{cat.description}</p>
        </Link>
      ))}
    </section>
  );
}
