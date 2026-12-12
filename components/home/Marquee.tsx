import styles from "./Marquee.module.css"

/* The track holds the list twice so a -50% loop is seamless. HomeMotion
   drives it and speeds it up with scroll velocity; without JS it is static. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>
          <span>{item}</span>
          <i aria-hidden="true" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className={styles.marquee} aria-label={label} role="region" data-marquee>
      <div className={styles.track} data-marquee-track>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
