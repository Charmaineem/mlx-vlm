import clsx from 'clsx';
import styles from './styles.module.css';

const features = [
  {
    title: 'Apple Silicon Native',
    description:
      'Runs on MLX for fast inference and fine-tuning on M-series Macs.',
    className: styles.large,
  },
  {
    title: 'Vision-Language Models',
    description: 'Load and run VLMs for image + text tasks.',
    className: styles.wide,
  },
  {
    title: 'Inference',
    description: 'Simple APIs for running models locally.',
    className: styles.wide,
  },
  {
    title: 'Fine-tuning',
    description: 'Train and adapt VLMs on your own data.',
  },
  {
    title: 'Open Source',
    description: 'Community-driven development on GitHub.',
    className: styles.wide,
  },
  {
    title: 'Python-first',
    description: 'Integrate into scripts, notebooks, and apps.',
  },
];

export default function FeatureBento() {
  return (
    <section className={styles.bento} aria-label="Key Feautures">
      {features.map((feature) => (
        <article
          key={feature.title}
          className={clsx(styles.card, feature.className)}>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </article>
      ))}
    </section>
  );
}
