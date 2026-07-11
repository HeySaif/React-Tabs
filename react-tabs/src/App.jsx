
import Tabs from './Tab';
import './App.css';

function App() {
  const tabs = [
    {
      label: 'Tab 1',
      content: <div className="tab-pane">This is content for Tab 1</div>
    },
    {
      label: 'Tab 2',
      content: <div className="tab-pane">This is content for Tab 2</div>
    },
    {
      label: 'Tab 3',
      content: <div className="tab-pane">This is content for Tab 3</div>
    }
  ];

  return (
    <div className="app-container">
      <Tabs tabsContent={tabs} />
    </div>
  );
}

export default App;