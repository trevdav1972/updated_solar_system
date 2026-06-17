// working perfectly and clean
// import React, { useState } from 'react';
// import { useShapeStorage } from '../storage/addShape';
// import './sidebar.css';
// import PlanetControls from './PlanetControls';

// const SideBar = ({ onShapeSelected }) => {


//   return (
//     <PlanetControls onShapeSelected={onShapeSelected} />
//   );
// };

// export default SideBar;


import React, { useState } from 'react';
import PlanetControls from './PlanetControls';
import ChatInterface from './ChatInterface';
import './sidebar.css';

const SideBar = ({ onShapeSelected }) => {
  const [activeTab, setActiveTab] = useState('planets');

  return (
    <div className="sidebar">
      <div className="tabs">
        <button
          className={activeTab === 'planets' ? 'active' : ''}
          onClick={() => setActiveTab('planets')}
        >
          Planets
        </button>
        <button
          className={activeTab === 'chat' ? 'active' : ''}
          onClick={() => setActiveTab('chat')}
        >
          ChatGPT
        </button>
      </div>
      {activeTab === 'planets' ? (
        <PlanetControls onShapeSelected={onShapeSelected} />
      ) : (
        <ChatInterface />
      )}
    </div>
  );
};

export default SideBar;
