import './EmptyState.css';

interface EmptyStateProps {
  onAddClick: () => void;
}

const EmptyState = ({ onAddClick }: EmptyStateProps) => {
  return (
    <div className="empty-state">
      <div className="empty-state-content">
        <div className="empty-state-icon">✨</div>
        <h2 className="empty-state-title">Your Journey Awaits</h2>
        <p className="empty-state-description">
          Start building your reverse bucket list by adding the amazing experiences you've already lived.
          Celebrate your accomplishments, big and small.
        </p>
        <button onClick={onAddClick} className="empty-state-btn">
          Add Your First Memory
        </button>
        <div className="empty-state-tips">
          <p className="tips-title">What to include:</p>
          <ul className="tips-list">
            <li>Adventures and travels</li>
            <li>Personal achievements</li>
            <li>Special moments with loved ones</li>
            <li>Learning experiences</li>
            <li>Anything that made you feel alive</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;
