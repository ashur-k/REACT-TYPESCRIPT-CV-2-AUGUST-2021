import "./StepByStepTutorialHeader.css";

const StepByStepTutorialHeader = () => {
  return (
    <header className="step-by-step-tutorial-header">
      <div className="step-by-step-tutorial-header__container">
        <div className="step-by-step-tutorial-header__eyebrow">
          <span className="step-by-step-tutorial-header__eyebrow-line" />
          <span>STEP-BY-STEP TUTORIAL</span>
        </div>

        <h1>Building an Asynchronous Endpoint in Django</h1>

        <p className="step-by-step-tutorial-header__overview">
          Follow a practical implementation, from setting up the endpoint to testing its behaviour
          under concurrent requests.
        </p>

        <section className="step-by-step-tutorial-header__build">
          <div className="step-by-step-tutorial-header__build-heading">
            <span className="step-by-step-tutorial-header__build-icon">✓</span>
            <h2>What you will build</h2>
          </div>

          <ul>
            <li>
              <span>✓</span>
              An asynchronous Django endpoint
            </li>
            <li>
              <span>✓</span>
              Concurrent request handling
            </li>
            <li>
              <span>✓</span>
              Practical testing and verification
            </li>
          </ul>
        </section>

        <div className="step-by-step-tutorial-header__metadata">
          <div className="step-by-step-tutorial-header__date">
            <span>◷</span>
            Published on 9 December 2026
          </div>

          <div className="step-by-step-tutorial-header__reading-time">
            Step-by-Step Tutorial <span>·</span> 8 min read
          </div>
        </div>

        <div className="step-by-step-tutorial-header__categories">
          <span>Django</span>
          <span>Python</span>
          <span>Backend Development</span>
        </div>
      </div>
    </header>
  );
};

export default StepByStepTutorialHeader;
