// Dijkstra's Algorithm for pathfinding
let dijkstraTimeouts = [];

export function stopDijkstra() {
  dijkstraTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
  dijkstraTimeouts = [];
}

export default function dijkstra(grid, startNode, endNode, dispatch, getSpeed) {
  const visitedNodesInOrder = [];
  const unvisitedNodes = getAllNodes(grid);
  const startNodeObj = grid[startNode.row][startNode.col];
  startNodeObj.distance = 0;

  while (unvisitedNodes.length) {
    // Check if visualization should continue
    if (window.store && (!window.store.getState().pathfinder.isRunning || window.store.getState().pathfinder.activeAlgorithm !== 'Dijkstra')) {
      return; // Stop if not running or algorithm changed
    }

    sortNodesByDistance(unvisitedNodes);
    const closestNode = unvisitedNodes.shift();
    
    // If we encounter a wall, skip it
    if (closestNode.isWall) continue;
    
    // If the closest node is at a distance of infinity, we must be trapped
    if (closestNode.distance === Infinity) {
      finishVisualization(dispatch, visitedNodesInOrder, []);
      return;
    }
    
    closestNode.isVisited = true;
    visitedNodesInOrder.push(closestNode);
    
    if (closestNode.row === endNode.row && closestNode.col === endNode.col) {
      const shortestPath = getNodesInShortestPathOrder(closestNode);
      finishVisualization(dispatch, visitedNodesInOrder, shortestPath);
      return;
    }
    
    updateUnvisitedNeighbors(closestNode, grid);
  }
  
  // If we reach here, no path was found
  finishVisualization(dispatch, visitedNodesInOrder, []);
}

function getAllNodes(grid) {
  const nodes = [];
  for (const row of grid) {
    for (const node of row) {
      nodes.push(node);
    }
  }
  return nodes;
}

function sortNodesByDistance(unvisitedNodes) {
  unvisitedNodes.sort((nodeA, nodeB) => nodeA.distance - nodeB.distance);
}

function updateUnvisitedNeighbors(node, grid) {
  const unvisitedNeighbors = getUnvisitedNeighbors(node, grid);
  for (const neighbor of unvisitedNeighbors) {
    // Use the node's weight property (random value 1-9)
    const weight = neighbor.weight || 1;
    const tentativeDistance = node.distance + weight;
    
    if (tentativeDistance < neighbor.distance) {
      neighbor.distance = tentativeDistance;
      neighbor.previousNode = node;
    }
  }
}

function getUnvisitedNeighbors(node, grid) {
  const neighbors = [];
  const { col, row } = node;
  
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < grid.length - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < grid[0].length - 1) neighbors.push(grid[row][col + 1]);
  
  return neighbors.filter(neighbor => !neighbor.isVisited);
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
    dijkstraTimeouts.push(timeoutId);
    delay += 20; // 20ms between each node
  });
  
  // Animate shortest path after visited nodes are done
  if (shortestPath.length > 0) {
    shortestPath.forEach((node, index) => {
      const timeoutId = setTimeout(() => {
        // Always set the shortest path, even if algorithm stops
        dispatch({ type: 'SET_SHORTEST_PATH', payload: shortestPath.slice(0, index + 1) });
      }, delay);
      dijkstraTimeouts.push(timeoutId);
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
  dijkstraTimeouts.push(timeoutId);
}