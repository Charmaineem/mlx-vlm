import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const categories = [
  {
    title: 'OCR Models',
    models: [
      {name: 'DeepSeek-OCR', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/deepseekocr/README.md'},
      {name: 'DeepSeek-OCR-2', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/deepseekocr_2/README.md'},
      {name: 'DOTS-OCR', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/dots_ocr/README.md'},
      {name: 'DOTS-MOCR', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/dots_ocr/README.md'},
      {name: 'GLM-OCR', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/glm_ocr/README.md'},
      {name: 'Falcon-OCR', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/falcon_ocr/README.md'},
    ],
  },
  {
    title: 'Vision-Language Models',
    models: [
      {name: 'Gemma 4', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/gemma4/README.md'},
      {name: 'Phi-4 Multimodal', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/phi4mm/README.md'},
      {name: 'Phi-4 Reasoning Vision', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/phi4_siglip/README.md'},
      {name: 'MiniCPM-V 4.6', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/minicpmv4_6/README.md'},
      {name: 'MiniCPM-o', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/minicpmo/README.md'},
      {name: 'Granite Vision 3.2', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/granite_vision/README.md'},
      {name: 'Granite 4.0 Vision', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/granite4_vision/README.md'},
      {name: 'Moondream3', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/moondream3/README.md'},
    ],
  },
  {
    title: 'Spatial & Pointing Models',
    models: [
      {name: 'MolmoPoint', href: 'https://github.com/Blaizzy/mlx-vlm/blob/main/mlx_vlm/models/molmo_point/README.md'},
    ],
  },
];

export default function ModelGuides() {
  return (
    <div className={styles.container}>
      {categories.map((category) => (
        <section key={category.title} className={styles.section}>
          <h2 className={styles.sectionTitle}>{category.title}</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Model</th>
                <th>Documentation</th>
              </tr>
            </thead>
            <tbody>
              {category.models.map((model) => (
                <tr key={model.name}>
                  <td>{model.name}</td>
                  <td>
                    <Link to={model.href}>Docs</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
