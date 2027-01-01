import React from 'react';
import styles from './styles.module.css';

const images = {
  'tiktok-shop.png': ['TikTok-Shop', 3000, 2000],
  'unigo-dex.png': ['UniGo-DEX', 3000, 2000],
  'apple.png': ['Apple', 1188, 1324],
  'tiktok-middleware.png': ['TikTok USDS', 1024, 1536],
  'tiktok-research.png': ['Amazon SDE Intern', 901, 1745],
  'amazon-intern.jpg': ['Amazon SDE Intern', 991, 1614],
  'amazon-return.jpg': ['Amazon', 991, 601],
  'google-nyu.jpg': ['Google Project Search', 978, 1507],
  'google-chat.jpg': ['Google DocuSign', 989, 1864],
  'google-offer.jpg': ['Google Offer Letter', 1280, 1623],
  'google-email.jpg': ['Google Project Search', 949, 1581],
  'google-match.jpg': ['Google Team Match', 959, 1260],
  'tiktok-verbal.jpg': ['TikTok Verbal Offer', 884, 2000],
  'tiktok-chat.jpg': ['TikTok', 957, 1814],
};

export function Gallery({children, stacked = false}) {
  return <div className={stacked ? styles.stacked : styles.gallery}>{children}</div>;
}

export function Photo({file, children}) {
  const [alt, width, height] = images[file];
  const src = '/img/career/' + file;
  return (
    <figure className={styles.figure}>
      <a href={src} target="_blank" rel="noopener noreferrer">
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </a>
      {children && <figcaption>{children}</figcaption>}
    </figure>
  );
}
