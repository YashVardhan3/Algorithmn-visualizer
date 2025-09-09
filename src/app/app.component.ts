import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

import { CodeDisplayComponent } from './components/code-display/code-display.component';
import { GraphVisualizerComponent } from './components/graph-visualizer/graph-visualizer.component';
import { SortingVisualizerComponent } from './components/sorting-visualizer/sorting-visualizer.component';
import { TreeVisualizerComponent } from './components/tree-visualizer/tree-visualizer.component';

interface Category {
  id: string;
  name: string;
}

interface Algorithm {
  id: string;
  name: string;
  category: string;
}

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
    FormsModule,
    SortingVisualizerComponent,
    GraphVisualizerComponent,
    TreeVisualizerComponent,
    CodeDisplayComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'algorithm-visualizer';

  activeCategory: string = '';
  selectedAlgorithm: string = '';

  categories: Category[] = [
    { id: 'sorting', name: '🔄 Sorting' },
    { id: 'graph', name: '🌐 Graph' },
    { id: 'tree', name: '🌳 Tree' }
  ];

  algorithms: Algorithm[] = [
    // Sorting Algorithms
    { id: 'bubble-sort', name: 'Bubble Sort', category: 'sorting' },
    { id: 'quick-sort', name: 'Quick Sort', category: 'sorting' },
    { id: 'merge-sort', name: 'Merge Sort', category: 'sorting' },
    { id: 'heap-sort', name: 'Heap Sort', category: 'sorting' },
    { id: 'insertion-sort', name: 'Insertion Sort', category: 'sorting' },
    { id: 'selection-sort', name: 'Selection Sort', category: 'sorting' },

    // Graph Algorithms
    { id: 'bfs', name: 'Breadth-First Search', category: 'graph' },
    { id: 'dfs', name: 'Depth-First Search', category: 'graph' },
    { id: 'dijkstra', name: 'Dijkstra\'s Algorithm', category: 'graph' },
    { id: 'astar', name: 'A* Search', category: 'graph' },
    { id: 'bellman-ford', name: 'Bellman-Ford', category: 'graph' },
    { id: 'floyd-warshall', name: 'Floyd-Warshall', category: 'graph' },

    // Tree Algorithms
    { id: 'inorder', name: 'Inorder Traversal', category: 'tree' },
    { id: 'preorder', name: 'Preorder Traversal', category: 'tree' },
    { id: 'postorder', name: 'Postorder Traversal', category: 'tree' },
    { id: 'bst-search', name: 'BST Search', category: 'tree' },
    { id: 'bst-insert', name: 'BST Insert', category: 'tree' }
  ];

  setActiveCategory(categoryId: string): void {
    this.activeCategory = categoryId;
    this.selectedAlgorithm = '';

    // Auto-select first algorithm of the category
    const firstAlgorithm = this.algorithms.find(algo => algo.category === categoryId);
    if (firstAlgorithm) {
      this.selectedAlgorithm = firstAlgorithm.id;
    }
  }

  getAlgorithmsForCategory(): Algorithm[] {
    return this.algorithms.filter(algo => algo.category === this.activeCategory);
  }

  onAlgorithmChange(): void {
    // Algorithm change logic can be handled here
    console.log('Selected algorithm:', this.selectedAlgorithm);
  }
}
