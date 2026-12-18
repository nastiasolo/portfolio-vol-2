import styles from "./ProjectFloor.module.css";

// One elevator floor. The parent shows and hides the elements marked with
// data-slide as the visitor scrolls; the dots scroll to a slide.
export default function ProjectFloor({ project, onSelectSlide, ref }) {
  const { floor, title, slides, liveLink, githubLink, wide } = project;

  return (
    <article ref={ref} className={`${styles.floor} ${wide ? styles.wide : ""}`}>
      <div className={styles.images}>
        {slides.map((slide, index) => (
          <picture key={slide.heading}>
            {slide.mobileImage && (
              <source
                media="(max-width: 700px)"
                srcSet={slide.mobileImage}
                width="1100"
                height="688"
              />
            )}
            <img
              className={styles.image}
              src={slide.image}
              alt={slide.alt}
              width={wide ? 1100 : 468}
              height={wide ? 688 : 1013}
              style={{ "--focus": slide.focus }}
              data-slide={index}
            />
          </picture>
        ))}
      </div>

      <div className={styles.body}>
        <p className={styles.number}>{floor}</p>
        <h2 className={styles.title}>{title}</h2>

        <div className={styles.slides}>
          {slides.map((slide, index) => (
            <div key={slide.heading} className={styles.slide} data-slide={index}>
              <h3 className={styles.heading}>{slide.heading}</h3>
              <p>{slide.text}</p>
              <p className={styles.note}>{slide.note}</p>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          )}
          {githubLink && (
            <a href={githubLink} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          <div className={styles.dots}>
            {slides.map((slide, index) => (
              <button
                key={slide.heading}
                type="button"
                className={styles.dotButton}
                aria-label={`${title}, slide ${index + 1} of ${slides.length}: ${slide.heading}`}
                onClick={() => onSelectSlide(index)}
              >
                <span className={styles.dot}>
                  <span data-slide={index} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
