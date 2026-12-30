import gleanHomepageImg from "../../images/glean-homepage.webp";
import gleanHomepageImgJpg from "../../images/glean-homepage.jpg";
import gleanCompareImg from "../../images/glean-compare.webp";
import gleanCompareImgJpg from "../../images/glean-compare.jpg";
import gleanPaymentOneImg from "../../images/glean-payment-1.webp";
import gleanPaymentOneImgJpg from "../../images/glean-payment-1.jpg";
import gleanPaymentTwoImg from "../../images/glean-payment-2.webp";
import gleanPaymentTwoImgJpg from "../../images/glean-payment-2.jpg";
import "./section-glean.css";

function SectionGlean() {
  return (
    <div className="section section-page">
      <h1>Glean.ai</h1>
      <div className="tech">
        <span>React</span>
        <span>Highcharts</span>
        <span>Node/GraphQL</span>
        <span>Webpack</span>
        <span>AWS</span>
        <span>AI/Machine Learning</span>
      </div>

      <p>
        Glean.ai is an{" "}
        <b>AI-powered spend intelligence solution from New York</b> that saves
        companies money by analyzing expense drivers and finding line-item level
        insights often overlooked by finance teams and budget owners.
      </p>
      <p>
        <b>Update:</b> Glean.ai was{" "}
        <a
          href="https://pipe.com/resources/press-releases/pipe-acquires-glean-ai-to-add-spend-management-to-suite-of-embedded-financial-solutions"
          target="_blank"
          rel="noopener noreferrer"
        >
          acquired by Pipe
        </a>{" "}
        in April 2025.
      </p>
      <p>
        When I joined the team was pre-revenue and early stage, and my role was
        to:
      </p>
      <ul>
        <li>improve development team feature delivery speed</li>
        <li>increase estimation accuracy</li>
        <li>help with key features for growth of the company and product</li>
      </ul>

      <p className="prominent">
        <b>
          Steps I took or strongly pushed the team in order to achieve these
          expectations
        </b>
      </p>
      <b>1. Added key features towards our product stability and value</b>
      <p>
        Payment processing
        <br />- enabled our <b>revenue stream</b> and Plaid integration
        <br />- added <b>International payments</b> functionality
        <div className="section-img-two-column">
          <div className="section-img">
            <picture className="section-img-center">
              <source
                srcSet={gleanPaymentOneImg.src}
                type="image/webp"
                alt="Glean.ai Payment"
              />
              <img src={gleanPaymentOneImgJpg.src} alt="Glean.ai Payment" />
            </picture>
          </div>
          <div className="section-img">
            <picture className="section-img-center">
              <source
                srcSet={gleanPaymentTwoImg.src}
                type="image/webp"
                alt="Glean.ai Payment"
              />
              <img src={gleanPaymentTwoImgJpg.src} alt="Glean.ai Payment" />
            </picture>
          </div>
        </div>
        New Homepage dashboard and vendor spend comparison
        <br />- it gave our users more actionable invoice and vendor analysis
        <div className="section-img-two-column">
          <div className="section-img">
            <picture className="section-img-center">
              <source
                srcSet={gleanHomepageImg.src}
                type="image/webp"
                alt="Glean.ai Homepage"
              />
              <img src={gleanHomepageImgJpg.src} alt="Glean.ai Homepage" />
            </picture>
          </div>
          <div className="section-img">
            <picture className="section-img-center">
              <source
                srcSet={gleanCompareImg.src}
                type="image/webp"
                alt="Glean.ai Compare"
              />
              <img src={gleanCompareImgJpg.src} alt="Glean.ai Compare" />
            </picture>
          </div>
        </div>
        More granular approach to building components
        <br />- increased our development velocity and cross-team understanding
        of the code that reduced "knowledge silos"
      </p>
      <b>2. Changed team communication</b>
      <p>
        By having weekly team sync we managed to establish certain engineering
        standards that helped out our code review process significantly.
        <br />
        We started documeting our best practices and created a technical roadmap
        that would guide our decision making process and ensure code quality.
      </p>
      <b>3. Pushed for engineers to own product feature discovery process</b>
      <p>
        By assigning specific feature owner we enabled engineers to ask the
        right questions and discover potential risks to development ahead of
        time. This role also provided a "hub" person who had the most context
        relevant for that specific feature.
        <br />
        We started giving relevant feedback to our product managers in order to
        reduce the scope of potential "rabbit holes" or split the feature into
        MVP and Nice To Have items.
      </p>
      <br />
      <p className="prominent">
        This effort eventually brough us to:
        <ul>
          <li>
            <b>
              Seed round ($10.8M raised in total) -{" "}
              <a
                href="https://techcrunch.com/2022/03/08/ex-better-com-cfo-raises-10-8m-to-build-glean-ai-or-accounts-payable-with-a-brain/"
                target="_blank"
                rel="noopener noreferrer"
              >
                TechCrunch article
              </a>
            </b>
          </li>
          <li>
            <b>first revenue stream</b> through introduction of Payment
            processing feature and extended International payments
          </li>
          <li>
            <b>client base growth</b>
          </li>
          <li>
            <b>
              consistent track record of feature delivery and product quality
            </b>
          </li>
        </ul>
      </p>
    </div>
  );
}

export default SectionGlean;
