import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TreeNode {
  value: number;
  x: number;
  y: number;
  left: TreeNode | null;
  right: TreeNode | null;
  visited: boolean;
  current: boolean;
  highlighted: boolean;
}

@Component({
  selector: 'app-tree-visualizer',
  imports: [CommonModule, FormsModule],
  templateUrl: './tree-visualizer.component.html',
  styleUrl: './tree-visualizer.component.scss'
})
export class TreeVisualizerComponent implements OnInit, OnChanges {
  @Input() algorithm: string = '';

  root: TreeNode | null = null;
  isRunning = false;
  isPaused = false;
  speed = 5;
  insertValue = 15;
  searchValue = 20;
  traversalOrder: number[] = [];
  currentStep = 0;

  ngOnInit() {
    this.generateSampleTree();
  }

  ngOnChanges() {
    this.reset();
  }

  generateSampleTree() {
    // Create a sample binary search tree
    this.root = this.createNode(25, 300, 50);
    this.root.left = this.createNode(15, 200, 120);
    this.root.right = this.createNode(35, 400, 120);
    this.root.left.left = this.createNode(10, 150, 190);
    this.root.left.right = this.createNode(20, 250, 190);
    this.root.right.left = this.createNode(30, 350, 190);
    this.root.right.right = this.createNode(40, 450, 190);
  }

  createNode(value: number, x: number, y: number): TreeNode {
    return {
      value,
      x,
      y,
      left: null,
      right: null,
      visited: false,
      current: false,
      highlighted: false
    };
  }

  async startVisualization() {
    if (this.isPaused) {
      this.isPaused = false;
      return;
    }

    this.reset();
    this.isRunning = true;

    switch (this.algorithm) {
      case 'inorder':
        await this.inorderTraversal(this.root);
        break;
      case 'preorder':
        await this.preorderTraversal(this.root);
        break;
      case 'postorder':
        await this.postorderTraversal(this.root);
        break;
      case 'bst-search':
        await this.bstSearch(this.root, this.searchValue);
        break;
      case 'bst-insert':
        await this.bstInsert(this.insertValue);
        break;
      default:
        console.log('Algorithm not implemented yet');
    }

    this.isRunning = false;
  }

  async inorderTraversal(node: TreeNode | null) {
    if (!node || !this.isRunning || this.isPaused) return;

    // Visit left subtree
    await this.inorderTraversal(node.left);

    if (!this.isRunning || this.isPaused) return;

    // Visit current node
    node.current = true;
    await this.delay();

    node.visited = true;
    node.current = false;
    this.traversalOrder.push(node.value);
    await this.delay();

    // Visit right subtree
    await this.inorderTraversal(node.right);
  }

  async preorderTraversal(node: TreeNode | null) {
    if (!node || !this.isRunning || this.isPaused) return;

    // Visit current node
    node.current = true;
    await this.delay();

    node.visited = true;
    node.current = false;
    this.traversalOrder.push(node.value);
    await this.delay();

    // Visit left subtree
    await this.preorderTraversal(node.left);

    if (!this.isRunning || this.isPaused) return;

    // Visit right subtree
    await this.preorderTraversal(node.right);
  }

  async postorderTraversal(node: TreeNode | null) {
    if (!node || !this.isRunning || this.isPaused) return;

    // Visit left subtree
    await this.postorderTraversal(node.left);

    if (!this.isRunning || this.isPaused) return;

    // Visit right subtree
    await this.postorderTraversal(node.right);

    if (!this.isRunning || this.isPaused) return;

    // Visit current node
    node.current = true;
    await this.delay();

    node.visited = true;
    node.current = false;
    this.traversalOrder.push(node.value);
    await this.delay();
  }

  async bstSearch(node: TreeNode | null, target: number): Promise<boolean> {
    if (!node || !this.isRunning || this.isPaused) return false;

    // Highlight current node
    node.current = true;
    await this.delay();

    if (node.value === target) {
      node.highlighted = true;
      node.current = false;
      this.traversalOrder.push(node.value);
      return true;
    }

    node.visited = true;
    node.current = false;
    this.traversalOrder.push(node.value);
    await this.delay();

    if (target < node.value) {
      return await this.bstSearch(node.left, target);
    } else {
      return await this.bstSearch(node.right, target);
    }
  }

  async bstInsert(value: number) {
    if (!this.root) {
      this.root = this.createNode(value, 300, 50);
      return;
    }

    let current: TreeNode | null = this.root;
    let parent: TreeNode | null = null;
    let isLeft = false;

    // Find insertion point
    while (current && this.isRunning && !this.isPaused) {
      current.current = true;
      await this.delay();

      parent = current;
      current.visited = true;
      current.current = false;
      this.traversalOrder.push(current.value);

      if (value < current.value) {
        current = current.left;
        isLeft = true;
      } else if (value > current.value) {
        current = current.right;
        isLeft = false;
      } else {
        // Value already exists
        return;
      }

      await this.delay();
    }

    if (parent && this.isRunning && !this.isPaused) {
      // Calculate position for new node
      const newX = parent.x + (isLeft ? -50 : 50);
      const newY = parent.y + 70;
      const newNode = this.createNode(value, newX, newY);

      if (isLeft) {
        parent.left = newNode;
      } else {
        parent.right = newNode;
      }

      newNode.highlighted = true;
      await this.delay();
    }
  }  getAllNodes(): TreeNode[] {
    const nodes: TreeNode[] = [];
    this.collectNodes(this.root, nodes);
    return nodes;
  }

  private collectNodes(node: TreeNode | null, nodes: TreeNode[]) {
    if (node) {
      nodes.push(node);
      this.collectNodes(node.left, nodes);
      this.collectNodes(node.right, nodes);
    }
  }

  getEdges(): { x1: number, y1: number, x2: number, y2: number }[] {
    const edges: { x1: number, y1: number, x2: number, y2: number }[] = [];
    this.collectEdges(this.root, edges);
    return edges;
  }

  private collectEdges(node: TreeNode | null, edges: { x1: number, y1: number, x2: number, y2: number }[]) {
    if (node) {
      if (node.left) {
        edges.push({ x1: node.x, y1: node.y, x2: node.left.x, y2: node.left.y });
        this.collectEdges(node.left, edges);
      }
      if (node.right) {
        edges.push({ x1: node.x, y1: node.y, x2: node.right.x, y2: node.right.y });
        this.collectEdges(node.right, edges);
      }
    }
  }

  getNodeClass(node: TreeNode): string {
    if (node.highlighted) return 'highlighted';
    if (node.current) return 'current';
    if (node.visited) return 'visited';
    return 'default';
  }

  pause() {
    this.isPaused = !this.isPaused;
  }

  reset() {
    this.isRunning = false;
    this.isPaused = false;
    this.traversalOrder = [];
    this.currentStep = 0;

    const nodes = this.getAllNodes();
    nodes.forEach(node => {
      node.visited = false;
      node.current = false;
      node.highlighted = false;
    });
  }

  private delay(): Promise<void> {
    return new Promise(resolve => {
      setTimeout(resolve, 1100 - this.speed * 100);
    });
  }
}
