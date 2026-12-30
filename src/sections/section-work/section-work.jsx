import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { config } from "@fortawesome/fontawesome-svg-core";
import { faEye } from "@fortawesome/free-regular-svg-icons";
import creditKarmaProjectImg from "../../images/credit-karma-project.webp";
import creditKarmaProjectImgJpg from "../../images/credit-karma-project.jpg";
import gleanProjectImg from "../../images/glean-project.webp";
import gleanProjectImgJpg from "../../images/glean-project.jpg";
import solarisbankProjectImg from "../../images/solarisbank-project.webp";
import solarisbankProjectImgJpg from "../../images/solarisbank-project.jpg";
import movieoProjectImg from "../../images/movieo-project.webp";
import movieoProjectImgJpg from "../../images/movieo-project.jpg";
import "@fortawesome/fontawesome-svg-core/styles.css"; // load FA core styles once
import "./section-work.css";

// Avoid FA injecting CSS at runtime; we import it above instead.
config.autoAddCss = false;

function SectionWork() {
  return (
    <div id="work" className="section section-work">
      <h2>Projects I worked on</h2>

      <div className="project">
        <a
          className="project-image"
          href="https://www.creditkarma.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <picture>
            <source
              srcSet={creditKarmaProjectImg.src}
              type="image/webp"
              alt="Credit Karma"
            />
            <img src={creditKarmaProjectImgJpg.src} alt="Credit Karma" />
          </picture>
        </a>
        <div className="project-description">
          <h3>Credit Karma</h3>
          <p>
            Credit Karma has over 90 million members and 1 billion in revenue
            annually. Recently&nbsp;
            <a
              href="https://techcrunch.com/2020/02/24/intuit-credit-karma/"
              target="_blank"
              rel="noopener noreferrer"
            >
              acquired by Intuit for 7.1b
            </a>
            . It offers free credit score reports, credit cards, personal loans
            shopping, tax filing and other financial products.
          </p>
          <div>
            <a href="/credit-karma-case-study">
              <button className="primary">Case study</button>
            </a>
            <a
              href="https://www.creditkarma.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="secondary">
                <FontAwesomeIcon icon={faEye} /> Visit website
              </button>
            </a>
          </div>
        </div>
      </div>

      <hr />

      <div className="project">
        <a
          className="project-image"
          href="https://www.glean.ai/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <picture>
            <source
              srcSet={gleanProjectImg.src}
              type="image/webp"
              alt="Glean.ai"
            />
            <img src={gleanProjectImgJpg.src} alt="Glean.ai" />
          </picture>
        </a>
        <div className="project-description">
          <h3>Glean.ai</h3>
          <p>
            Glean.ai is Smart AP that gives finance teams visibility, clarity, and
            confidence with their vendor spend. It{" "}
            <a
              href="https://techcrunch.com/2022/03/08/ex-better-com-cfo-raises-10-8m-to-build-glean-ai-or-accounts-payable-with-a-brain/"
              target="_blank"
              rel="noopener noreferrer"
            >
              raised $10.8M
            </a>{" "}
            and was{" "}
            <a
              href="https://pipe.com/resources/press-releases/pipe-acquires-glean-ai-to-add-spend-management-to-suite-of-embedded-financial-solutions"
              target="_blank"
              rel="noopener noreferrer"
            >
              acquired by Pipe
            </a>{" "}
            in 2025. You can automate accounting workflows and identify savings
            opportunities at the line-item level as well as get the big picture
            on your company’s spend.
          </p>
          <div>
            <a href="/glean-case-study">
              <button className="primary">Case study</button>
            </a>
            <a
              href="https://www.glean.ai/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="secondary">
                <FontAwesomeIcon icon={faEye} /> Visit website
              </button>
            </a>
          </div>
        </div>
      </div>

      <hr />

      <div className="project">
        <a
          className="project-image"
          href="https://www.solarisbank.com/en/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <picture>
            <source
              srcSet={solarisbankProjectImg.src}
              type="image/webp"
              alt="solarisBank"
            />
            <img src={solarisbankProjectImgJpg.src} alt="solarisBank" />
          </picture>
        </a>
        <div className="project-description">
          <h3>solarisBank</h3>
          <p>
            solarisBank is a Berlin-based 250-person fintech company which took
            them less than three years to build the banking-as-a-platform, scale
            up a team, and raise almost €100m in funding rounds with Arvato,
            BBVA, Visa, Lakestar and other.
          </p>
          <div>
            <a href="/solarisbank-case-study">
              <button className="primary">Case study</button>
            </a>
            <a
              href="https://www.solarisbank.com/en/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="secondary">
                <FontAwesomeIcon icon={faEye} /> Visit website
              </button>
            </a>
          </div>
        </div>
      </div>

      <hr />

      <div className="project">
        <a
          className="project-image"
          href="https://movieo.me/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <picture>
            <source
              srcSet={movieoProjectImg.src}
              type="image/webp"
              alt="Movieo"
            />
            <img src={movieoProjectImgJpg.src} alt="Movieo" />
          </picture>
        </a>
        <div className="project-description">
          <h3>Movieo</h3>
          <p>
            My friends and I love movies, but finding great ones to watch is
            usually a hassle. We had been searching for a simple and
            well-designed movie-browsing interface, yet we couldn't find one.
            Therefore, we decided to create one ourselves.
          </p>
          <div>
            <a href="/movieo-case-study">
              <button className="primary">Case study</button>
            </a>
            <a
              href="https://movieo.me/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="secondary">
                <FontAwesomeIcon icon={faEye} /> Visit website
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SectionWork;
