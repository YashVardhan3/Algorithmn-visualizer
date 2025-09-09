import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Node {
  id: number;
  x: number;
  y: number;
  visited: boolean;
  current: boolean;
  inQueue: boolean;
  distance?: number;
  previous?: number | null;
}

interface Edge {
  from: number;
  to: number;
  weight?: number;
}

@Component({
  selector: 'app-graph-visualizer',
  imports: [CommonModule, FormsModule],
  templateUrl: './graph-visualizer.component.html',
  styleUrl: './graph-visualizer.component.scss'
})
export class GraphVisualizerComponent implements OnInit, OnChanges {
  @Input() algorithm: string = '';

  nodes: Node[] = [];
  edges: Edge[] = [];
  isRunning = false;
  isPaused = false;
  speed = 5;
  startNode = 0;
  visitedOrder: number[] = [];
  currentStep = 0;

  ngOnInit() {
    this.generateSampleGraph();
  }

  ngOnChanges() {
    this.reset();
  }

  generateSampleGraph() {
    // Create a simple connected graph
    this.nodes = [
      { id: 0, x: 150, y: 100, visited: false, current: false, inQueue: false, distance: Infinity, previous: null },
      { id: 1, x: 300, y: 100, visited: false, current: false, inQueue: false, distance: Infinity, previous: null },
      { id: 2, x: 450, y: 100, visited: false, current: false, inQueue: false, distance: Infinity, previous: null },
      { id: 3, x: 150, y: 250, visited: false, current: false, inQueue: false, distance: Infinity, previous: null },
      { id: 4, x: 300, y: 250, visited: false, current: false, inQueue: false, distance: Infinity, previous: null },
      { id: 5, x: 450, y: 250, visited: false, current: false, inQueue: false, distance: Infinity, previous: null }
    ];

    this.edges = [
      { from: 0, to: 1, weight: 4 }, { from: 1, to: 2, weight: 3 },
      { from: 0, to: 3, weight: 2 }, { from: 1, to: 4, weight: 1 }, { from: 2, to: 5, weight: 2 },
      { from: 3, to: 4, weight: 5 }, { from: 4, to: 5, weight: 3 },
      { from: 0, to: 4, weight: 6 }, { from: 1, to: 5, weight: 7 }
    ];
  }

  async startVisualization() {
    if (this.isPaused) {
      this.isPaused = false;
      return;
    }

    this.reset();
    this.isRunning = true;

    switch (this.algorithm) {
      case 'bfs':
        await this.bfsVisualization();
        break;
      case 'dfs':
        await this.dfsVisualization();
        break;
      case 'dijkstra':
        await this.dijkstraVisualization();
        break;
      default:
        console.log('Algorithm not implemented yet');
    }

    this.isRunning = false;
  }

  async bfsVisualization() {
    const queue: number[] = [this.startNode];
    const visited = new Set<number>();

    this.nodes[this.startNode].inQueue = true;
    await this.delay();

    while (queue.length > 0 && this.isRunning && !this.isPaused) {
      const currentNodeId = queue.shift()!;

      if (visited.has(currentNodeId)) continue;

      // Mark as current
      this.nodes[currentNodeId].current = true;
      this.nodes[currentNodeId].inQueue = false;
      await this.delay();

      // Mark as visited
      visited.add(currentNodeId);
      this.nodes[currentNodeId].visited = true;
      this.nodes[currentNodeId].current = false;
      this.visitedOrder.push(currentNodeId);

      // Add neighbors to queue
      const neighbors = this.getNeighbors(currentNodeId);
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor) && !queue.includes(neighbor)) {
          queue.push(neighbor);
          this.nodes[neighbor].inQueue = true;
        }
      }

      await this.delay();
    }
  }

  async dfsVisualization() {
    const visited = new Set<number>();
    await this.dfsRecursive(this.startNode, visited);
  }

  async dfsRecursive(nodeId: number, visited: Set<number>) {
    if (visited.has(nodeId) || !this.isRunning || this.isPaused) return;

    // Mark as current
    this.nodes[nodeId].current = true;
    await this.delay();

    // Mark as visited
    visited.add(nodeId);
    this.nodes[nodeId].visited = true;
    this.nodes[nodeId].current = false;
    this.visitedOrder.push(nodeId);
    await this.delay();

    // Visit neighbors
    const neighbors = this.getNeighbors(nodeId);
    for (const neighbor of neighbors) {
      await this.dfsRecursive(neighbor, visited);
    }
  }

  async dijkstraVisualization() {
    // Initialize distances
    this.nodes.forEach((node, index) => {
      node.distance = index === this.startNode ? 0 : Infinity;
      node.previous = null;
    });

    const unvisited = new Set<number>(this.nodes.map(n => n.id));

    while (unvisited.size > 0 && this.isRunning && !this.isPaused) {
      // Find unvisited node with minimum distance
      let currentNode = -1;
      let minDistance = Infinity;

      for (const nodeId of unvisited) {
        if (this.nodes[nodeId].distance! < minDistance) {
          minDistance = this.nodes[nodeId].distance!;
          currentNode = nodeId;
        }
      }

      if (currentNode === -1 || minDistance === Infinity) break;

      // Mark current node
      this.nodes[currentNode].current = true;
      await this.delay();

      // Update distances to neighbors
      const neighbors = this.getNeighborsWithWeights(currentNode);
      for (const { nodeId: neighborId, weight } of neighbors) {
        if (unvisited.has(neighborId)) {
          const newDistance = this.nodes[currentNode].distance! + weight;
          if (newDistance < this.nodes[neighborId].distance!) {
            this.nodes[neighborId].distance = newDistance;
            this.nodes[neighborId].previous = currentNode;
            this.nodes[neighborId].inQueue = true;
          }
        }
      }

      await this.delay();

      // Mark as visited
      unvisited.delete(currentNode);
      this.nodes[currentNode].visited = true;
      this.nodes[currentNode].current = false;
      this.visitedOrder.push(currentNode);

      // Update queue status
      this.nodes.forEach(node => {
        if (unvisited.has(node.id) && node.distance !== Infinity) {
          node.inQueue = true;
        } else if (!unvisited.has(node.id)) {
          node.inQueue = false;
        }
      });

      await this.delay();
    }
  }

  getNeighborsWithWeights(nodeId: number): { nodeId: number, weight: number }[] {
    return this.edges
      .filter(edge => edge.from === nodeId || edge.to === nodeId)
      .map(edge => ({
        nodeId: edge.from === nodeId ? edge.to : edge.from,
        weight: edge.weight ?? 1
      }));
  }

  getNeighbors(nodeId: number): number[] {
    return this.edges
      .filter(edge => edge.from === nodeId || edge.to === nodeId)
      .map(edge => edge.from === nodeId ? edge.to : edge.from);
  }

  pause() {
    this.isPaused = !this.isPaused;
  }

  reset() {
    this.isRunning = false;
    this.isPaused = false;
    this.visitedOrder = [];
    this.currentStep = 0;

    this.nodes.forEach(node => {
      node.visited = false;
      node.current = false;
      node.inQueue = false;
      node.distance = Infinity;
      node.previous = null;
    });
  }

  private delay(): Promise<void> {
    return new Promise(resolve => {
      setTimeout(resolve, 1100 - this.speed * 100);
    });
  }

  getNodeClass(node: Node): string {
    if (node.current) return 'current';
    if (node.visited) return 'visited';
    if (node.inQueue) return 'queue';
    return 'default';
  }

  isInfinite(value: number | undefined): boolean {
    return value === Infinity;
  }

  getNodeLabel(node: Node): string {
    if (this.algorithm === 'dijkstra' && node.distance !== undefined && node.distance !== Infinity) {
      return `${node.id} (${node.distance})`;
    }
    return node.id.toString();
  }
}
