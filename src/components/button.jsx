import styles from './button.module.css'

function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
}) {
  return (
    <button className={`${styles.button} ${styles[variant]}`} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button