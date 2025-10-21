import './Header.css';

interface HeaderProps {
  experienceCount: number;
}

const Header = ({ experienceCount }: HeaderProps) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-title-section">
          <h1 className="header-title">Reverse Bucket List</h1>
          <p className="header-subtitle">Celebrate the amazing things you've already experienced</p>
        </div>
        {experienceCount > 0 && (
          <div className="experience-count">
            <span className="count-number">{experienceCount}</span>
            <span className="count-label">{experienceCount === 1 ? 'memory' : 'memories'}</span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
