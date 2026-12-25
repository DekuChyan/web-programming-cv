function Header() {
  return (
    <header>
      <h1>Єва Михалик</h1>
      <p>
        <strong>Cybersecurity Student</strong> | IT Trading Operator | QA &amp; DevOps Enthusiast{' '}
        <span title="Callsign для CTF та безпекових лабораторій">(alias: Kai Kovat)</span>
      </p>
      <nav aria-label="Навігація по резюме">
        <ul>
          <li><a href="#about">Про мене</a></li>
          <li><a href="#experience">Досвід роботи</a></li>
          <li><a href="#education">Освіта</a></li>
          <li><a href="#skills">Навички</a></li>
          <li><a href="#contacts">Контакти</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
