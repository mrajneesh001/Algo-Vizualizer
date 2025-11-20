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

### Pathfinding Visualizer
- **Interactive Grid** - Click and drag to draw walls
- **Movable Start/End Points** - Drag to reposition
- **Weighted Paths** - Dijkstra algorithm uses random weights (1-10)

## Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)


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