import "./EngineeringDeepDiveHeader.css";

const EngineeringDeepDiveHeader = () => {
  return (
    <header className="engineering-deep-dive-header">
      <div className="engineering-deep-dive-header__content">
        <div className="engineering-deep-dive-header__eyebrow">
          <span className="engineering-deep-dive-header__eyebrow-line" />
          <span>ENGINEERING DEEP DIVE</span>
        </div>

        <h1>High-Concurrency Asynchronous Endpoint in Django</h1>

        <p className="engineering-deep-dive-header__overview">
          For some time, I wanted to build a complete, end-to-end microservices application to
          deepen my technical knowledge and gain hands-on experience bringing together the
          technologies I had worked with professionally in a Kanban/Agile team. Having never
          assembled all of those pieces into a complete system from the ground up, I set out to
          explore the architectural trade-offs firsthand. I began building an e-commerce platform
          comprising independent microservices for Users, Products, Store, Orders, and Cart—each
          with its own database, orchestrated through Docker, and exposed via an API gateway. As the
          system evolved, I encountered challenges around handling concurrent requests efficiently,
          particularly when a Django service depended on multiple external services. This led me to
          explore ASGI, asynchronous execution, and the trade-offs involved. This article documents
          that journey: Building a High-Concurrency Asynchronous Endpoint in Django.
        </p>

        <div className="engineering-deep-dive-header__divider" />

        <div className="engineering-deep-dive-header__publication">
          <span className="engineering-deep-dive-header__publication-icon">◷</span>
          <span>Published on 9 December 2026</span>
        </div>

        <p className="engineering-deep-dive-header__reading-time">
          Engineering Deep Dive <span>·</span> 8 min read
        </p>

        <div className="engineering-deep-dive-header__categories">
          <span>Django</span>
          <span>Python</span>
          <span>Backend Engineering</span>
        </div>
      </div>

      {/* <figure className="engineering-deep-dive-header__banner">
        <img src="/images/shorter_5Ls1stZ.jpg" alt="Software engineering workstation" />
      </figure> */}
    </header>
  );
};

export default EngineeringDeepDiveHeader;
