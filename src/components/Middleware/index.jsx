import React, {Children, isValidElement, useEffect, useRef, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {DiagramBackground, diagrams} from './Diagrams';
import en from './en.json';
import es from './es.json';
import ja from './ja.json';
import ko from './ko.json';
import vi from './vi.json';
import traditional from './zh-Hant.json';
import styles from './styles.module.css';

const translations = {en, es, ja, ko, vi, 'zh-Hant': traditional};
const elements = children => Children.toArray(children).filter(isValidElement);

function Diagram({scene: Scene, t, label}) {
  const svg = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => {
    // 译文较长时仅压缩超出节点宽度的标签。
    for (const text of svg.current.querySelectorAll('text[data-width]')) {
      text.removeAttribute('textLength');
      if (text.getComputedTextLength() > Number(text.dataset.width)) {
        text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
        text.setAttribute('textLength', text.dataset.width);
      }
    }
  }, [Scene, t]);

  return (
    <div className={styles.viewport}>
      <button type="button" className={styles.zoom} aria-label={t('放大图表')} aria-pressed={zoomed}
        onClick={() => setZoomed(value => !value)}>
        <svg ref={svg} viewBox="326 207 812 286" role="img" aria-label={label}>
          <DiagramBackground />
          <Scene t={t} />
        </svg>
      </button>
    </div>
  );
}

export default function Middleware({children}) {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const t = React.useCallback(key => translations[currentLocale]?.[key] ?? key, [currentLocale]);
  const names = ['MySQL', 'Redis', t('消息队列（MQ）')];
  const [active, select] = useState(0);
  const [steps, setSteps] = useState([0, 0, 0]);

  // 直接复用文档中的标题和列表，保留各语言的原文和锚点。
  const sections = elements(children);
  const modules = names.map((name, i) => ({
    name,
    heading: sections[i * 2].props.children,
    items: elements(sections[i * 2 + 1].props.children).map(item => Children.toArray(item.props.children)[0].props.children),
  }));
  const frame = useRef(null);
  function chooseTopic(moduleIndex, topicIndex) {
    setSteps(old => old.map((step, i) => i === moduleIndex ? topicIndex : step));
    if (frame.current.getBoundingClientRect().top < 64) {
      frame.current.scrollIntoView({block: 'start'});
    }
  }

  return (
    <>
      {children}
      <section className={styles.root}>
        <div className={styles.menu}>
          {names.map((name, i) => (
            <button key={name} type="button" aria-pressed={active === i} onClick={() => select(i)}>
              <span>0{i + 1}</span>{name}
            </button>
          ))}
        </div>
        {modules.map(({name, heading, items}, i) => {
          const step = steps[i];
          const interactive = diagrams[i].length > 1;
          return (
            <div key={name} hidden={i !== active} className={styles.panel}>
              <div className={styles.frame} ref={i === active ? frame : null}>
                <div className={styles.bar}>
                  <div>{heading}</div>
                  {interactive && <span aria-live="polite">0{step + 1} / 04</span>}
                </div>
                {active === i && <Diagram key={step} scene={diagrams[i][step]} label={interactive ? items[step] : name} t={t} />}
              </div>
              <div className={styles.topics}>
                {items.map((term, j) => (
                  <div key={j} className={styles.topic}>
                    {interactive ? (
                      <button type="button" aria-pressed={step === j}
                        onClick={() => chooseTopic(i, j)}>
                        {term}
                      </button>
                    ) : <strong>{term}</strong>}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
