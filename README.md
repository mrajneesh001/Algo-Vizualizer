# Algorithm Visualizer

An interactive web application for visualizing sorting and pathfinding algorithms in real-time. Built with React and Redux.

## Features

### Sorting Algorithms
- **Bubble Sort** - Compare adjacent elements and swap if needed
- **Quick Sort** - Divide and conquer with pivot selection
- **Merge Sort** - Recursively divide and merge sorted arrays
- **Selection Sort** - Find minimum element and place in sorted position
- **Insertion Sort** - Build sorted array one element at a time with visual buffer placeholder

### Pathfinding Algorithms
- **Dijkstra's Algorithm** - Weighted shortest path algorithm
- **Breadth-First Search (BFS)** - Unweighted shortest path algorithm

## Key Features

### Sorting Visualizer
- **Adjustable Array Size** - Change array size from 10 to 200 elements
- **Variable Speed Control** - Adjust visualization speed (1-10)
- **Color-Coded Visualization**:
  - Blue - Unsorted elements
  - Yellow - Elements being compared
  - Red - Elements being swapped
  - Purple - Current element being processed
  - Green - Sorted elements
- **Insertion Sort Buffer** - Special dashed-border placeholder showing element being inserted
- **Responsive Design** - Automatically adjusts bar size based on window size

### Pathfinding Visualizer
- **Interactive Grid** - Click and drag to draw walls
- **Movable Start/End Points** - Drag to reposition
- **Dynamic Cell Sizing** - Grid cells scale to fit available space
- **Weighted Paths** - Dijkstra algorithm uses random weights (1-10)
- **Visual Path Animation**:
  - Green - Start node
  - Red - End node
  - Black - Wall nodes
  - Light Blue - Visited nodes
  - Yellow - Shortest path
- **Persistent Results** - Path remains visible after algorithm completion

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd viz-app

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## Usage

### Sorting Visualizer
1. Select a sorting algorithm from the sidebar
2. Adjust array size and speed using sliders
3. Click "Generate New Array" for a new random array
4. Click "Sort!" to start visualization
5. Algorithm stops automatically when changing size or selecting new algorithm

### Pathfinding Visualizer
1. Select Dijkstra or BFS from the sidebar
2. Click and drag to draw walls on the grid
3. Drag start (green) or end (red) nodes to reposition
4. Click "Find Path!" to visualize the algorithm
5. Click "Clear Path" to remove visualization while keeping walls
6. Click "Generate New Grid" for a fresh start

## Technologies Used

- **React** - UI framework
- **Redux** - State management
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Core logic

## Project Structure

```
viz-app/
├── src/
│   ├── algorithms/       # Algorithm implementations
│   │   ├── bubbleSort.js
│   │   ├── quickSort.js
│   │   ├── mergeSort.js
│   │   ├── selectionSort.js
│   │   ├── insertionSort.js
│   │   ├── dijkstra.js
│   │   └── bfs.js
│   ├── components/       # React components
│   │   ├── Sidebar.js
│   │   └── Sidebar.css
│   ├── pages/           # Main page components
│   │   ├── Home.js
│   │   ├── SortingAlgorithm.js
│   │   ├── SortingAlgorithm.css
│   │   ├── PathFinder.js
│   │   └── PathFinder.css
│   ├── redux/           # Redux store and reducers
│   │   ├── store.js
│   │   └── reducers/
│   │       ├── index.js
│   │       ├── controlsReducer.js
│   │       └── pathfinderReducer.js
│   ├── App.js
│   └── index.js
└── package.json
```

## Features Implementation

### Algorithm Controls
- **Dynamic Speed Adjustment** - Change speed during execution
- **Immediate Stop** - Changing array size or algorithm stops current visualization
- **Responsive Visualization** - Grid/bars resize with window

### State Management
- **Global Redux Store** - Centralized state management
- **Timeout Management** - Clean algorithm cancellation
- **Persistent Visualization** - Results stay visible after completion

## Build

```bash
# Create production build
npm run build
```

## License

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Contributing

Feel free to submit issues and enhancement requests!
