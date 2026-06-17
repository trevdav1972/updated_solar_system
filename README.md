# Solar System Simulation with React Three Fiber and ChatGPT Integration

## Overview

This project is a dynamic solar system simulation created with React Three Fiber, React Three Rapier, and integrated with OpenAI's ChatGPT API. Users can add, modify, and delete celestial objects (planets, moons) via a graphical interface or ChatGPT commands.

## Features

- **Real-time 3D rendering** with React Three Fiber and React Three Rapier.
- **ChatGPT integration** for dynamic interactions and commands.
- **Interactive GUI** for managing celestial objects.
- **Persistent chat history** and shape data across sessions.
- **Dynamic object creation and management** (e.g., creating planets, moons).

## Demo

[Include a link to a live demo if available]

## Installation

### Prerequisites

- Node.js (v14.x or higher)
- npm or yarn

### Clone the Repository

```bash
git clone https://github.com/your-username/solar-system-simulation.git
cd solar-system-simulation
```

### Install Dependencies

```bash
npm install
# or
yarn install
```

### Environment Variables

Create a `.env` file in the root directory and add your OpenAI API key:

```
REACT_APP_OPENAI_API_KEY=your_openai_api_key
```

## Usage

### Running the Project

```bash
npm start
# or
yarn start
```

Open your browser and navigate to `http://localhost:3000` to view the application.

### User Interface

- **Sidebar**:
  - **Tabs**: Switch between the Planet Controls and ChatGPT interface.
  - **Planet Controls**: Add, update, and delete celestial objects.
  - **ChatGPT Interface**: Send commands to create or modify celestial objects via natural language.

- **Canvas**:
  - Displays the 3D solar system with interactive celestial objects.
  - Use mouse controls to navigate around the 3D scene.

### ChatGPT Commands

Commands can be sent to ChatGPT to dynamically create or modify celestial objects. Example commands:

- `Create a planet with id: earth, x: 10, y: 0, z: 0, size: [1, 32, 32], type: dynamic, group: sun, radius: 10, speed: 0.2, rotation: [0, 0, 0], rotateReverse: false, color: blue, name: Earth`
- `Delete all objects`
- `Update the model`

## Folder Structure

```
src/
├── App.jsx
├── UI/
│   ├── SideBar.jsx
│   ├── PlanetControls.jsx
│   ├── ChatInterface.jsx
│   ├── sidebar.css
├── scene/
│   ├── Scene.jsx
│   ├── objects/
│   │   ├── RenderShape.jsx
│   │   ├── Ground.jsx
│   │   ├── FloatingBox.jsx
│   │   ├── OrbitingSphere.jsx
├── storage/
│   ├── addShape.js
│   ├── openaiConfig.js
├── index.js
├── index.css
└── ...
```

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any features, bug fixes, or enhancements.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.


