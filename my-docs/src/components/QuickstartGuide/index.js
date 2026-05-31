import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const INSTALL_STEPS = [
  {
    title: 'Check requirements',
    description: 'Requires an Apple silicon Mac (M1 or later) and Python 3.9+.',
  },
  {
    title: 'Install the package',
    description: 'Install MLX-VLM via pip.',
    code: 'pip install mlx-vlm',
  },
  {
    title: 'Run your first model',
    description: 'Pull a model from Hugging Face and prompt it with an image.',
    code:
      'python -m mlx_vlm.generate --model mlx-community/Qwen2-VL-2B-Instruct-4bit --image image.jpg --prompt "Describe this image"',
  },
];

const NEXT_STEPS = [
  {
    title: 'Supported models',
    description: 'See all VLMs available on mlx-community.',
    href: 'https://huggingface.co/mlx-community',
    icon: 'book',
  },
  {
    title: 'Benchmarks',
    description: 'Performance numbers across M-series chips and model sizes.',
    href: 'https://github.com/Blaizzy/mlx-vlm',
    icon: 'chart',
  },
];

function StepIcon({type}) {
  if (type === 'book') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M18 20V10M12 20V4M6 20v-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


export default function QuickstartGuide() {
  return (
    <>
      <p className={styles.sectionLabel}>Quick install</p>
      <div className={styles.steps}>
        {INSTALL_STEPS.map((step, index) => (
          <div key={step.title} className={styles.step}>
            <div className={styles.stepNumber}>{index + 1}</div>
            <div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
              {step.badges ? (
                <div className={styles.badges}>
                  {step.badges.map((badge, badgeIndex) => (
                    <span key={badge} className={styles.badge}>
                      {badgeIndex === 0 ? <AppleBadgeIcon /> : null}
                      {badge}
                    </span>
                  ))}
                </div>
              ) : null}
              {step.code ? (
                <pre className={styles.codeBlock}>
                  <code>{step.code}</code>
                </pre>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <p className={styles.sectionLabel}>Next steps</p>
      <div className={styles.nextSteps}>
        {NEXT_STEPS.map((item) => (
          <Link
            key={item.title}
            className={styles.nextStepCard}
            to={item.href}
            {...(item.href.startsWith('http')
              ? {target: '_blank', rel: 'noopener noreferrer'}
              : {})}>
            <span className={styles.cardIcon}>
              <StepIcon type={item.icon} />
            </span>
            <span>
              <p className={styles.cardTitle}>{item.title}</p>
              <p className={styles.cardDescription}>{item.description}</p>
            </span>
            <span className={styles.cardArrow} aria-hidden>
              →
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
