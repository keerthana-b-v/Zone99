import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoContainer}>
        <div className={styles.logoIcon}>X</div>
        <div className={styles.logoText}>Zone<span>99</span></div>
      </div>
      <ul className={styles.navLinks}>
        <li className={styles.navLink}>DRONES</li>
        <li className={styles.navLink}>GADGETS</li>
        <li className={styles.navLink}>ABOUT</li>
      </ul>
      <div className={styles.callButton}>
        CALL NOW
      </div>
    </nav>
  );
};

export default Navbar;
