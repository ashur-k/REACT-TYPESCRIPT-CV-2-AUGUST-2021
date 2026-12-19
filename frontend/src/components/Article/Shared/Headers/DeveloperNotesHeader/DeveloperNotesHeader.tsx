import "./DeveloperNotesHeader.css";

const DeveloperNotesHeader = () => {
  return (
    <header className="developer-notes-header">
      <div className="developer-notes-header__container">
        <div className="developer-notes-header__eyebrow">
          <span className="developer-notes-header__icon">✎</span>
          <span>DEVELOPER NOTES</span>
        </div>

        <h1>Things I Learned About Django Async Views</h1>

        <p className="developer-notes-header__overview">
          Notes from implementation, debugging and understanding asynchronous behaviour in a real
          application.
        </p>

        <div className="developer-notes-header__divider" />

        <div className="developer-notes-header__metadata">
          <div className="developer-notes-header__date">
            <span>◷</span>9 December 2026
          </div>

          <span className="developer-notes-header__separator">·</span>

          <div className="developer-notes-header__reading-time">5 min read</div>
        </div>

        <div className="developer-notes-header__categories">
          <span>Development</span>
          <span>Lessons Learned</span>
          <span>Django</span>
        </div>
      </div>
    </header>
  );
};

export default DeveloperNotesHeader;
