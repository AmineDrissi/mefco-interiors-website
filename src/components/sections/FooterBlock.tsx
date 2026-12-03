import { GlitchText } from '../motion/GlitchText';
import { HoverScramble } from '../motion/HoverScramble';

export function FooterBlock() {
  return (
    <footer className="f">
      <div className="frow">
        <div>
          <div className="brand-lg">
            <GlitchText text="MEFCO" frequency={3200} /> <em>Interiors</em>
          </div>
          <div style={{ marginTop: 14 }}>Interior Design &amp; Build · Dubai · Abu Dhabi</div>
        </div>
        <div>
          <h6>
            <HoverScramble text="Practices" onReveal />
          </h6>
          <ul>
            <li>
              <a href="#services">Hospitality</a>
            </li>
            <li>
              <a href="#services">Retail</a>
            </li>
            <li>
              <a href="#services">Office Fit-out</a>
            </li>
            <li>
              <a href="#services">Kitchen Interiors</a>
            </li>
          </ul>
        </div>
        <div>
          <h6>
            <HoverScramble text="Studio" onReveal />
          </h6>
          <ul>
            <li>
              <a href="#process">Process</a>
            </li>
            <li>
              <a href="#work">Selected work</a>
            </li>
            <li>
              <a href="#studio">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <h6>
            <HoverScramble text="Social" onReveal />
          </h6>
          <ul>
            <li>
              <a
                href="https://www.instagram.com/mefcokitcheninteriors/"
                target="_blank"
                rel="noopener"
              >
                Instagram ↗
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/people/Mefco-Interior-Design-Studio/61556678373821/"
                target="_blank"
                rel="noopener"
              >
                Facebook ↗
              </a>
            </li>
            <li>
              <a href="tel:+971547530657">+971 54 753 0657</a>
            </li>
            <li>
              <a href="mailto:info@mefcointeriors.ae">info@mefcointeriors.ae</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="fbottom">
        <span>© 2025 · MEFCO Interiors LLC · All work shown reproduced with client permission.</span>
        <span>Spaces, built from nothing.</span>
      </div>
    </footer>
  );
}
