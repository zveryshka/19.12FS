import style from './Footer.module.scss'

export default function Footer() {
  return (
    <footer className={style.wrapper}>
      $copy; Patrik Kapustochka {new Date().getFullYear()}
    </footer>
  )
}
