import { useState } from 'react';
import './Tab.css';

function Tab({ tabsContent }) {
  
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  function handleOnClick(getSelectedIndex) {
    setCurrentTabIndex(getSelectedIndex);
  }

  return (
    <div className="tabs-wrapper">
      
      <div className="tabs-heading">
        {tabsContent.map((tabItem, index) => (
          <button
            key={tabItem.label}
            className={`tab-btn ${currentTabIndex === index ? 'active' : ''}`}
            onClick={() => handleOnClick(index)}
          >
            {tabItem.label}
          </button>
        ))}
      </div>

      {/* 2. The Dynamic Content Display Area */}
      <div className="tabs-content">
        {tabsContent[currentTabIndex] && tabsContent[currentTabIndex].content}
      </div>

    </div>
  );
}

export default Tab;