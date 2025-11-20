// BFS (Breadth-First Search) Algorithm for pathfinding
let bfsTimeouts = [];

export function stopBFS() {
  bfsTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  bfsTimeouts = [];
}

export default function bfs(grid, startNode, endNode, dispatch, getSpeed) {
  const visitedNodesInOrder = [];
  const queue = [];
  const startNodeObj = grid[startNode.row][startNode.col];
  
  queue.push(startNodeObj);
  startNodeObj.isVisited = true;

  while (queue.length > 0) {
    // Check if visualization should continue
    if (window.store && (!window.store.getState().pathfinder.isRunning || window.store.getState().pathfinder.activeAlgorithm !== 'BFS')) {
      return; // Stop if not running or algorithm changed
    }

    const currentNode = queue.shift();
    visitedNodesInOrder.push(currentNode);
    
    // If we found the end node, reconstruct and return the path
    if (currentNode.row === endNode.row && currentNode.col === endNode.col) {
      const shortestPath = getNodesInShortestPathOrder(currentNode);
      finishVisualization(dispatch, visitedNodesInOrder, shortestPath);
      return;
    }
    
    // Add all unvisited neighbors to queue
    const neighbors = getUnvisitedNeighbors(currentNode, grid);
    for (const neighbor of neighbors) {
      if (!neighbor.isWall && !neighbor.isVisited) {
        neighbor.isVisited = true;
        neighbor.previousNode = currentNode;
        queue.push(neighbor);
      }
    }
  }
  
  // If we reach here, no path was found
  finishVisualization(dispatch, visitedNodesInOrder, []);
}

function getUnvisitedNeighbors(node, grid) {
  const neighbors = [];
  const { col, row } = node;
  
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  
  return neighbors;
}

function getNodesInShortestPathOrder(finishNode) {
  const nodesInShortestPathOrder = [];
  let currentNode = finishNode;
  while (currentNode !== null) {
    nodesInShortestPathOrder.unshift(currentNode);
    currentNode = currentNode.previousNode;
  }
  return nodesInShortestPathOrder;
}

function finishVisualization(dispatch, visitedNodes, shortestPath) {
  let delay = 0;
  
  // Animate visited nodes
  visitedNodes.forEach((node, index) => {
    const timeoutId = setTimeout(() => {
      if (window.store && window.store.getState().pathfinder.isRunning) {
        dispatch({ type: 'SET_VISITED_NODES', payload: visitedNodes.slice(0, index + 1) });
      }
    }, delay);
    bfsTimeouts.push(timeoutId);
    delay += 20; // 20ms between each node
  });
  
  // Animate shortest path after visited nodes are done
  if (shortestPath.length > 0) {
    shortestPath.forEach((node, index) => {
      const timeoutId = setTimeout(() => {
        // Always set the shortest path, even if algorithm stops
        dispatch({ type: 'SET_SHORTEST_PATH', payload: shortestPath.slice(0, index + 1) });
      }, delay);
      bfsTimeouts.push(timeoutId);
      delay += 50; // 50ms between each shortest path node
    });
  }
  
  // Finish the algorithm - ensure final state is set
  const timeoutId = setTimeout(() => {
    // Set final visited nodes and shortest path to ensure they persist
    dispatch({ type: 'SET_VISITED_NODES', payload: visitedNodes });
    if (shortestPath.length > 0) {
      dispatch({ type: 'SET_SHORTEST_PATH', payload: shortestPath });
    }
    dispatch({ type: 'SET_PATHFINDER_RUNNING', payload: false });
  }, delay + 100);
  bfsTimeouts.push(timeoutId);
}