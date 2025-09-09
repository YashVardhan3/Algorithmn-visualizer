import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ArrayItem {
  value: number;
  state: 'default' | 'comparing' | 'swapping' | 'sorted' | 'current';
}

interface SortingStats {
  comparisons: number;
  swaps: number;
  timeElapsed: number;
}

type SortingAlgorithm = 'bubble-sort' | 'quick-sort' | 'merge-sort' | 'heap-sort' | 'insertion-sort' | 'selection-sort';

@Component({
  selector: 'app-sorting-visualizer',
  imports: [CommonModule, FormsModule],
  templateUrl: './sorting-visualizer.component.html',
  styleUrl: './sorting-visualizer.component.scss'
})
export class SortingVisualizerComponent implements OnInit, OnChanges {
  @Input() algorithm: string = '';

  array: ArrayItem[] = [];
  arraySize: number = 50;
  speed: number = 5;
  isPlaying: boolean = false;
  status: string = 'Ready';
  stats: SortingStats = {
    comparisons: 0,
    swaps: 0,
    timeElapsed: 0
  };

  private animationTimeoutId: any;
  private startTime: number = 0;

  ngOnInit(): void {
    this.generateNewArray();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['algorithm'] && !changes['algorithm'].firstChange) {
      this.resetArray();
    }
  }

  generateNewArray(): void {
    this.array = [];
    for (let i = 0; i < this.arraySize; i++) {
      this.array.push({
        value: Math.floor(Math.random() * 100) + 10,
        state: 'default'
      });
    }
    this.resetStats();
  }

  startSorting(): void {
    if (!this.algorithm) return;

    this.isPlaying = true;
    this.status = 'Sorting...';
    this.startTime = Date.now();

    switch (this.algorithm) {
      case 'bubble-sort':
        this.bubbleSort();
        break;
      case 'quick-sort':
        this.quickSort(0, this.array.length - 1);
        break;
      case 'merge-sort':
        this.mergeSort(0, this.array.length - 1);
        break;
      case 'insertion-sort':
        this.insertionSort();
        break;
      case 'selection-sort':
        this.selectionSort();
        break;
      case 'heap-sort':
        this.heapSort();
        break;
      default:
        this.bubbleSort();
    }
  }

  pauseSorting(): void {
    this.isPlaying = false;
    this.status = 'Paused';
    if (this.animationTimeoutId) {
      clearTimeout(this.animationTimeoutId);
    }
  }

  resetArray(): void {
    this.pauseSorting();
    this.generateNewArray();
    this.status = 'Ready';
  }

  private resetStats(): void {
    this.stats = {
      comparisons: 0,
      swaps: 0,
      timeElapsed: 0
    };
  }

  private async bubbleSort(): Promise<void> {
    const n = this.array.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!this.isPlaying) return;

        // Highlight comparison
        this.array[j].state = 'comparing';
        this.array[j + 1].state = 'comparing';
        this.stats.comparisons++;

        await this.delay(1100 - this.speed * 100);

        if (this.array[j].value > this.array[j + 1].value) {
          // Swap
          this.array[j].state = 'swapping';
          this.array[j + 1].state = 'swapping';

          await this.delay(200);

          const temp = this.array[j];
          this.array[j] = this.array[j + 1];
          this.array[j + 1] = temp;
          this.stats.swaps++;

          await this.delay(200);
        }

        // Reset states
        this.array[j].state = 'default';
        this.array[j + 1].state = 'default';
      }

      // Mark as sorted
      this.array[n - i - 1].state = 'sorted';
    }

    if (this.array.length > 0) {
      this.array[0].state = 'sorted';
    }

    this.completeSorting();
  }

  private async quickSort(low: number, high: number): Promise<void> {
    if (low < high && this.isPlaying) {
      const pi = await this.partition(low, high);
      await this.quickSort(low, pi - 1);
      await this.quickSort(pi + 1, high);
    }
  }

  private async partition(low: number, high: number): Promise<number> {
    const pivot = this.array[high].value;
    this.array[high].state = 'current';

    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (!this.isPlaying) return j;

      this.array[j].state = 'comparing';
      this.stats.comparisons++;

      await this.delay(1100 - this.speed * 100);

      if (this.array[j].value < pivot) {
        i++;
        if (i !== j) {
          this.array[i].state = 'swapping';
          this.array[j].state = 'swapping';

          await this.delay(200);

          const temp = this.array[i];
          this.array[i] = this.array[j];
          this.array[j] = temp;
          this.stats.swaps++;
        }
      }

      this.array[j].state = 'default';
      if (i >= 0) this.array[i].state = 'default';
    }

    // Place pivot in correct position
    this.array[i + 1].state = 'swapping';
    this.array[high].state = 'swapping';

    await this.delay(200);

    const temp = this.array[i + 1];
    this.array[i + 1] = this.array[high];
    this.array[high] = temp;
    this.stats.swaps++;

    this.array[i + 1].state = 'sorted';
    this.array[high].state = 'default';

    return i + 1;
  }

  private async insertionSort(): Promise<void> {
    for (let i = 1; i < this.array.length; i++) {
      if (!this.isPlaying) return;

      const key = this.array[i];
      this.array[i].state = 'current';
      let j = i - 1;

      await this.delay(1100 - this.speed * 100);

      while (j >= 0 && this.array[j].value > key.value && this.isPlaying) {
        this.array[j].state = 'comparing';
        this.stats.comparisons++;

        await this.delay(1100 - this.speed * 100);

        this.array[j + 1] = this.array[j];
        this.array[j].state = 'default';
        this.stats.swaps++;
        j--;
      }

      this.array[j + 1] = key;
      this.array[j + 1].state = 'default';
    }

    this.completeSorting();
  }

  private async selectionSort(): Promise<void> {
    for (let i = 0; i < this.array.length - 1; i++) {
      if (!this.isPlaying) return;

      let minIdx = i;
      this.array[i].state = 'current';

      for (let j = i + 1; j < this.array.length; j++) {
        if (!this.isPlaying) return;

        this.array[j].state = 'comparing';
        this.stats.comparisons++;

        await this.delay(1100 - this.speed * 100);

        if (this.array[j].value < this.array[minIdx].value) {
          if (minIdx !== i) this.array[minIdx].state = 'default';
          minIdx = j;
          this.array[minIdx].state = 'current';
        } else {
          this.array[j].state = 'default';
        }
      }

      if (minIdx !== i) {
        this.array[i].state = 'swapping';
        this.array[minIdx].state = 'swapping';

        await this.delay(300);

        const temp = this.array[i];
        this.array[i] = this.array[minIdx];
        this.array[minIdx] = temp;
        this.stats.swaps++;
      }

      this.array[i].state = 'sorted';
    }

    if (this.array.length > 0) {
      this.array[this.array.length - 1].state = 'sorted';
    }

    this.completeSorting();
  }

  private async mergeSort(left: number, right: number): Promise<void> {
    if (left < right && this.isPlaying) {
      const mid = Math.floor((left + right) / 2);
      await this.mergeSort(left, mid);
      await this.mergeSort(mid + 1, right);
      await this.merge(left, mid, right);
    }
  }

  private async merge(left: number, mid: number, right: number): Promise<void> {
    const leftArr = this.array.slice(left, mid + 1);
    const rightArr = this.array.slice(mid + 1, right + 1);

    let i = 0, j = 0, k = left;

    while (i < leftArr.length && j < rightArr.length && this.isPlaying) {
      this.stats.comparisons++;

      if (leftArr[i].value <= rightArr[j].value) {
        this.array[k] = { ...leftArr[i], state: 'current' };
        i++;
      } else {
        this.array[k] = { ...rightArr[j], state: 'current' };
        j++;
      }

      await this.delay(1100 - this.speed * 100);
      this.array[k].state = 'default';
      k++;
    }

    while (i < leftArr.length && this.isPlaying) {
      this.array[k] = { ...leftArr[i], state: 'current' };
      await this.delay(1100 - this.speed * 100);
      this.array[k].state = 'default';
      i++;
      k++;
    }

    while (j < rightArr.length && this.isPlaying) {
      this.array[k] = { ...rightArr[j], state: 'current' };
      await this.delay(1100 - this.speed * 100);
      this.array[k].state = 'default';
      j++;
      k++;
    }
  }

  private async heapSort(): Promise<void> {
    const n = this.array.length;

    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      await this.heapify(n, i);
    }

    // Extract elements from heap one by one
    for (let i = n - 1; i > 0; i--) {
      if (!this.isPlaying) return;

      // Move current root to end
      this.array[0].state = 'swapping';
      this.array[i].state = 'swapping';

      await this.delay(300);

      const temp = this.array[0];
      this.array[0] = this.array[i];
      this.array[i] = temp;
      this.stats.swaps++;

      this.array[i].state = 'sorted';
      this.array[0].state = 'default';

      // Call heapify on the reduced heap
      await this.heapify(i, 0);
    }

    if (this.array.length > 0) {
      this.array[0].state = 'sorted';
    }

    this.completeSorting();
  }

  private async heapify(n: number, i: number): Promise<void> {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n) {
      this.stats.comparisons++;
      if (this.array[left].value > this.array[largest].value) {
        largest = left;
      }
    }

    if (right < n) {
      this.stats.comparisons++;
      if (this.array[right].value > this.array[largest].value) {
        largest = right;
      }
    }

    if (largest !== i && this.isPlaying) {
      this.array[i].state = 'swapping';
      this.array[largest].state = 'swapping';

      await this.delay(300);

      const temp = this.array[i];
      this.array[i] = this.array[largest];
      this.array[largest] = temp;
      this.stats.swaps++;

      this.array[i].state = 'default';
      this.array[largest].state = 'default';

      await this.heapify(n, largest);
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => {
      this.animationTimeoutId = setTimeout(resolve, ms);
    });
  }

  private completeSorting(): void {
    this.isPlaying = false;
    this.status = 'Completed';
    this.stats.timeElapsed = Date.now() - this.startTime;

    // Mark all as sorted
    this.array.forEach(item => item.state = 'sorted');
  }

  getBarColor(state: string): string {
    const colors = {
      'default': '#4a90e2',
      'comparing': '#f39c12',
      'swapping': '#e74c3c',
      'sorted': '#27ae60',
      'current': '#9b59b6'
    };
    return colors[state as keyof typeof colors] || colors.default;
  }

  trackByIndex(index: number): number {
    return index;
  }

  getStatusClass(): string {
    return this.status.toLowerCase().replace(' ', '-');
  }

  getAlgorithmName(): string {
    const names: Record<string, string> = {
      'bubble-sort': 'Bubble Sort',
      'quick-sort': 'Quick Sort',
      'merge-sort': 'Merge Sort',
      'heap-sort': 'Heap Sort',
      'insertion-sort': 'Insertion Sort',
      'selection-sort': 'Selection Sort'
    };
    return names[this.algorithm] || 'Unknown Algorithm';
  }

  getTimeComplexity(): string {
    const complexities: Record<string, string> = {
      'bubble-sort': 'O(n²)',
      'quick-sort': 'O(n log n) avg, O(n²) worst',
      'merge-sort': 'O(n log n)',
      'heap-sort': 'O(n log n)',
      'insertion-sort': 'O(n²)',
      'selection-sort': 'O(n²)'
    };
    return complexities[this.algorithm] || 'Unknown';
  }

  getSpaceComplexity(): string {
    const complexities: Record<string, string> = {
      'bubble-sort': 'O(1)',
      'quick-sort': 'O(log n)',
      'merge-sort': 'O(n)',
      'heap-sort': 'O(1)',
      'insertion-sort': 'O(1)',
      'selection-sort': 'O(1)'
    };
    return complexities[this.algorithm] || 'Unknown';
  }

  getStability(): string {
    const stability: Record<string, string> = {
      'bubble-sort': 'Stable',
      'quick-sort': 'Unstable',
      'merge-sort': 'Stable',
      'heap-sort': 'Unstable',
      'insertion-sort': 'Stable',
      'selection-sort': 'Unstable'
    };
    return stability[this.algorithm] || 'Unknown';
  }
}
