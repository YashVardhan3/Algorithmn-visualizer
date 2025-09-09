import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MonacoEditorModule } from 'ngx-monaco-editor';

interface AlgorithmInfo {
  name: string;
  code: string;
  description: string;
  bestCase: string;
  averageCase: string;
  worstCase: string;
  spaceComplexity: string;
  keyPoints: string[];
  useCases: string[];
}

@Component({
    selector: 'app-code-display',
    standalone: true,
    imports: [
        CommonModule,
    MonacoEditorModule, FormsModule
    ],
    templateUrl: './code-display.component.html',
    styleUrl: './code-display.component.scss'
})
export class CodeDisplayComponent implements OnInit {
    ngOnInit(): void {
        console.log('[CodeDisplay] ngOnInit algorithmId:', this.algorithmId);
        if (!this.code && this.algorithmId) {
            const algo = this.getCurrentAlgorithm();
            this.code = algo ? algo.code : '';
            console.log('[CodeDisplay] ngOnInit set code:', this.code);
        }
    }
    private _algorithmId: string = '';
    @Input()
    set algorithmId(value: string) {
        console.log('[CodeDisplay] setter called with:', value);
        this._algorithmId = value;
        const algo = this.getCurrentAlgorithm();
        this.code = algo ? algo.code : '';
        console.log('[CodeDisplay] setter set code:', this.code);
    }
    get algorithmId(): string {
        return this._algorithmId;
    }

    expanded: boolean = false;
    copied: boolean = false;

    editorOptions = { theme: 'vs-dark', language: 'java', readOnly: true, minimap: { enabled: false } };
    code: string = '';

  private readonly algorithmData: Record<string, AlgorithmInfo> = {
    'bubble-sort': {
      name: 'Bubble Sort',
      code: `public class BubbleSort {
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        boolean swapped;

        for (int i = 0; i < n - 1; i++) {
            swapped = false;

            // Last i elements are already in place
            for (int j = 0; j < n - i - 1; j++) {
                // Compare adjacent elements
                if (arr[j] > arr[j + 1]) {
                    // Swap if they are in wrong order
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    swapped = true;
                }
            }

            // If no swapping occurred, array is sorted
            if (!swapped) break;
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 34, 25, 12, 22, 11, 90};
        System.out.println("Original array:");
        printArray(arr);

        bubbleSort(arr);

        System.out.println("Sorted array:");
        printArray(arr);
    }

    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }
}`,
      description: 'Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
      bestCase: 'O(n)',
      averageCase: 'O(n²)',
      worstCase: 'O(n²)',
      spaceComplexity: 'O(1)',
      keyPoints: [
        'Simple implementation but inefficient for large datasets',
        'In-place sorting algorithm',
        'Stable sorting algorithm',
        'Adaptive - performs better on nearly sorted data',
        'Can detect if array is already sorted'
      ],
      useCases: [
        'Educational purposes to understand sorting',
        'Small datasets where simplicity is preferred',
        'When memory space is extremely limited'
      ]
    },
    'quick-sort': {
      name: 'Quick Sort',
      code: `public class QuickSort {
    public static void quickSort(int[] arr, int low, int high) {
        if (low < high) {
            // Partition the array and get pivot index
            int pivotIndex = partition(arr, low, high);

            // Recursively sort elements before and after partition
            quickSort(arr, low, pivotIndex - 1);
            quickSort(arr, pivotIndex + 1, high);
        }
    }

    private static int partition(int[] arr, int low, int high) {
        // Choose rightmost element as pivot
        int pivot = arr[high];
        int i = low - 1; // Index of smaller element

        for (int j = low; j < high; j++) {
            // If current element is smaller than or equal to pivot
            if (arr[j] <= pivot) {
                i++;
                swap(arr, i, j);
            }
        }

        // Place pivot in correct position
        swap(arr, i + 1, high);
        return i + 1;
    }

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    public static void main(String[] args) {
        int[] arr = {10, 7, 8, 9, 1, 5};
        System.out.println("Original array:");
        printArray(arr);

        quickSort(arr, 0, arr.length - 1);

        System.out.println("Sorted array:");
        printArray(arr);
    }

    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }
}`,
      description: 'Quick Sort is a divide-and-conquer algorithm that picks a pivot element and partitions the array around the pivot, then recursively sorts the sub-arrays.',
      bestCase: 'O(n log n)',
      averageCase: 'O(n log n)',
      worstCase: 'O(n²)',
      spaceComplexity: 'O(log n)',
      keyPoints: [
        'Divide-and-conquer approach',
        'In-place sorting with O(log n) extra space for recursion',
        'Not stable by default',
        'Performance depends on pivot selection',
        'Generally faster than other O(n log n) algorithms'
      ],
      useCases: [
        'General-purpose sorting for large datasets',
        'When average-case performance is important',
        'System sort implementations (with optimizations)'
      ]
    },
    'merge-sort': {
      name: 'Merge Sort',
      code: `public class MergeSort {
    public static void mergeSort(int[] arr, int left, int right) {
        if (left < right) {
            // Find the middle point
            int mid = left + (right - left) / 2;

            // Sort first and second halves
            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);

            // Merge the sorted halves
            merge(arr, left, mid, right);
        }
    }

    private static void merge(int[] arr, int left, int mid, int right) {
        // Create temp arrays for left and right subarrays
        int[] leftArray = new int[mid - left + 1];
        int[] rightArray = new int[right - mid];

        // Copy data to temp arrays
        System.arraycopy(arr, left, leftArray, 0, leftArray.length);
        System.arraycopy(arr, mid + 1, rightArray, 0, rightArray.length);

        // Merge the temp arrays back into arr[left..right]
        int i = 0, j = 0, k = left;

        while (i < leftArray.length && j < rightArray.length) {
            if (leftArray[i] <= rightArray[j]) {
                arr[k] = leftArray[i];
                i++;
            } else {
                arr[k] = rightArray[j];
                j++;
            }
            k++;
        }

        // Copy remaining elements
        while (i < leftArray.length) {
            arr[k] = leftArray[i];
            i++;
            k++;
        }

        while (j < rightArray.length) {
            arr[k] = rightArray[j];
            j++;
            k++;
        }
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6, 7};
        System.out.println("Original array:");
        printArray(arr);

        mergeSort(arr, 0, arr.length - 1);

        System.out.println("Sorted array:");
        printArray(arr);
    }

    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }
}`,
      description: 'Merge Sort is a divide-and-conquer algorithm that divides the array into two halves, sorts them separately, and then merges them back together.',
      bestCase: 'O(n log n)',
      averageCase: 'O(n log n)',
      worstCase: 'O(n log n)',
      spaceComplexity: 'O(n)',
      keyPoints: [
        'Guaranteed O(n log n) time complexity',
        'Stable sorting algorithm',
        'Divide-and-conquer approach',
        'Requires O(n) extra space',
        'Excellent for large datasets'
      ],
      useCases: [
        'When stable sorting is required',
        'Large datasets where consistent performance is needed',
        'External sorting algorithms',
        'When worst-case performance guarantees are important'
      ]
    },
    'insertion-sort': {
      name: 'Insertion Sort',
      code: `public class InsertionSort {
    public static void insertionSort(int[] arr) {
        int n = arr.length;

        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;

            // Move elements greater than key one position ahead
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }

            // Insert key at correct position
            arr[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6};
        System.out.println("Original array:");
        printArray(arr);

        insertionSort(arr);

        System.out.println("Sorted array:");
        printArray(arr);
    }

    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }
}`,
      description: 'Insertion Sort builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms but simple to implement.',
      bestCase: 'O(n)',
      averageCase: 'O(n²)',
      worstCase: 'O(n²)',
      spaceComplexity: 'O(1)',
      keyPoints: [
        'Simple implementation',
        'Efficient for small datasets',
        'Adaptive - efficient for nearly sorted data',
        'Stable and in-place',
        'Online - can sort a list as it receives it'
      ],
      useCases: [
        'Small datasets (< 50 elements)',
        'Nearly sorted arrays',
        'As a subroutine in hybrid algorithms',
        'When simplicity is more important than efficiency'
      ]
    },
    'selection-sort': {
      name: 'Selection Sort',
      code: `public class SelectionSort {
    public static void selectionSort(int[] arr) {
        int n = arr.length;

        for (int i = 0; i < n - 1; i++) {
            // Find minimum element in remaining array
            int minIndex = i;

            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIndex]) {
                    minIndex = j;
                }
            }

            // Swap minimum element with first element
            if (minIndex != i) {
                int temp = arr[i];
                arr[i] = arr[minIndex];
                arr[minIndex] = temp;
            }
        }
    }

    public static void main(String[] args) {
        int[] arr = {64, 25, 12, 22, 11};
        System.out.println("Original array:");
        printArray(arr);

        selectionSort(arr);

        System.out.println("Sorted array:");
        printArray(arr);
    }

    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }
}`,
      description: 'Selection Sort finds the minimum element from the unsorted portion and places it at the beginning. This process is repeated for the remaining unsorted portion.',
      bestCase: 'O(n²)',
      averageCase: 'O(n²)',
      worstCase: 'O(n²)',
      spaceComplexity: 'O(1)',
      keyPoints: [
        'Simple to understand and implement',
        'In-place sorting algorithm',
        'Not stable by default',
        'Makes minimum number of swaps',
        'Performance independent of input data'
      ],
      useCases: [
        'When memory write is costly',
        'Small datasets',
        'When simplicity is preferred over efficiency',
        'Educational purposes'
      ]
    },
    'heap-sort': {
      name: 'Heap Sort',
      code: `public class HeapSort {
    public static void heapSort(int[] arr) {
        int n = arr.length;

        // Build max heap
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }

        // Extract elements from heap one by one
        for (int i = n - 1; i > 0; i--) {
            // Move current root to end
            swap(arr, 0, i);

            // Call heapify on reduced heap
            heapify(arr, i, 0);
        }
    }

    private static void heapify(int[] arr, int n, int i) {
        int largest = i; // Initialize largest as root
        int left = 2 * i + 1; // Left child
        int right = 2 * i + 2; // Right child

        // If left child is larger than root
        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }

        // If right child is larger than largest so far
        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }

        // If largest is not root
        if (largest != i) {
            swap(arr, i, largest);

            // Recursively heapify the affected sub-tree
            heapify(arr, n, largest);
        }
    }

    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }

    public static void main(String[] args) {
        int[] arr = {12, 11, 13, 5, 6, 7};
        System.out.println("Original array:");
        printArray(arr);

        heapSort(arr);

        System.out.println("Sorted array:");
        printArray(arr);
    }

    public static void printArray(int[] arr) {
        for (int value : arr) {
            System.out.print(value + " ");
        }
        System.out.println();
    }
}`,
      description: 'Heap Sort uses a binary heap data structure to sort elements. It first builds a max heap and then repeatedly extracts the maximum element.',
      bestCase: 'O(n log n)',
      averageCase: 'O(n log n)',
      worstCase: 'O(n log n)',
      spaceComplexity: 'O(1)',
      keyPoints: [
        'Guaranteed O(n log n) time complexity',
        'In-place sorting algorithm',
        'Not stable',
        'Uses heap data structure',
        'Consistent performance regardless of input'
      ],
      useCases: [
        'When consistent O(n log n) performance is needed',
        'Systems with memory constraints',
        'Real-time systems requiring predictable performance',
        'Priority queue implementations'
      ]
    },

    // Graph Algorithm Implementations
    'bfs': {
      name: 'Breadth-First Search (BFS)',
      code: `import java.util.*;

public class BFS {
    private int vertices;
    private LinkedList<Integer>[] adjacencyList;

    @SuppressWarnings("unchecked")
    public BFS(int vertices) {
        this.vertices = vertices;
        adjacencyList = new LinkedList[vertices];
        for (int i = 0; i < vertices; i++) {
            adjacencyList[i] = new LinkedList<>();
        }
    }

    public void addEdge(int source, int destination) {
        adjacencyList[source].add(destination);
        adjacencyList[destination].add(source); // For undirected graph
    }

    public void bfsTraversal(int startVertex) {
        boolean[] visited = new boolean[vertices];
        Queue<Integer> queue = new LinkedList<>();

        visited[startVertex] = true;
        queue.offer(startVertex);

        System.out.println("BFS Traversal starting from vertex " + startVertex + ":");

        while (!queue.isEmpty()) {
            int currentVertex = queue.poll();
            System.out.print(currentVertex + " ");

            for (int adjacentVertex : adjacencyList[currentVertex]) {
                if (!visited[adjacentVertex]) {
                    visited[adjacentVertex] = true;
                    queue.offer(adjacentVertex);
                }
            }
        }
        System.out.println();
    }

    public static void main(String[] args) {
        BFS graph = new BFS(6);
        graph.addEdge(0, 1);
        graph.addEdge(0, 2);
        graph.addEdge(1, 3);
        graph.addEdge(2, 4);
        graph.addEdge(3, 5);

        graph.bfsTraversal(0);
    }
}`,
      description: 'Breadth-First Search explores all vertices at the current depth before moving to vertices at the next depth level.',
      bestCase: 'O(V + E)',
      averageCase: 'O(V + E)',
      worstCase: 'O(V + E)',
      spaceComplexity: 'O(V)',
      keyPoints: [
        'Uses a queue data structure',
        'Explores vertices level by level',
        'Finds shortest path in unweighted graphs',
        'Complete algorithm - finds solution if it exists'
      ],
      useCases: [
        'Finding shortest path in unweighted graphs',
        'Level-order tree traversal',
        'Finding connected components',
        'Web crawling and social network analysis'
      ]
    },

    'dfs': {
      name: 'Depth-First Search (DFS)',
      code: `import java.util.*;

public class DFS {
    private int vertices;
    private LinkedList<Integer>[] adjacencyList;

    @SuppressWarnings("unchecked")
    public DFS(int vertices) {
        this.vertices = vertices;
        adjacencyList = new LinkedList[vertices];
        for (int i = 0; i < vertices; i++) {
            adjacencyList[i] = new LinkedList<>();
        }
    }

    public void addEdge(int source, int destination) {
        adjacencyList[source].add(destination);
        adjacencyList[destination].add(source);
    }

    public void dfsTraversal(int startVertex) {
        boolean[] visited = new boolean[vertices];
        System.out.println("DFS Traversal starting from vertex " + startVertex + ":");
        dfsRecursive(startVertex, visited);
        System.out.println();
    }

    private void dfsRecursive(int vertex, boolean[] visited) {
        visited[vertex] = true;
        System.out.print(vertex + " ");

        for (int adjacentVertex : adjacencyList[vertex]) {
            if (!visited[adjacentVertex]) {
                dfsRecursive(adjacentVertex, visited);
            }
        }
    }

    public static void main(String[] args) {
        DFS graph = new DFS(6);
        graph.addEdge(0, 1);
        graph.addEdge(0, 2);
        graph.addEdge(1, 3);
        graph.addEdge(2, 4);
        graph.addEdge(3, 5);

        graph.dfsTraversal(0);
    }
}`,
      description: 'Depth-First Search explores as far as possible along each branch before backtracking.',
      bestCase: 'O(V + E)',
      averageCase: 'O(V + E)',
      worstCase: 'O(V + E)',
      spaceComplexity: 'O(V)',
      keyPoints: [
        'Uses recursion or stack data structure',
        'Explores vertices depth-wise',
        'Memory efficient for deep graphs',
        'Can detect cycles in graphs'
      ],
      useCases: [
        'Topological sorting',
        'Detecting cycles in graphs',
        'Path finding in mazes',
        'Connected components analysis'
      ]
    },

    'dijkstra': {
      name: 'Dijkstra\'s Algorithm',
      code: `import java.util.*;

public class DijkstraAlgorithm {
    static class Node implements Comparable<Node> {
        int vertex;
        int distance;

        Node(int vertex, int distance) {
            this.vertex = vertex;
            this.distance = distance;
        }

        @Override
        public int compareTo(Node other) {
            return Integer.compare(this.distance, other.distance);
        }
    }

    static class Edge {
        int destination;
        int weight;

        Edge(int destination, int weight) {
            this.destination = destination;
            this.weight = weight;
        }
    }

    private int vertices;
    private List<List<Edge>> adjacencyList;

    public DijkstraAlgorithm(int vertices) {
        this.vertices = vertices;
        adjacencyList = new ArrayList<>();
        for (int i = 0; i < vertices; i++) {
            adjacencyList.add(new ArrayList<>());
        }
    }

    public void addEdge(int source, int destination, int weight) {
        adjacencyList.get(source).add(new Edge(destination, weight));
        adjacencyList.get(destination).add(new Edge(source, weight)); // For undirected graph
    }

    public int[] dijkstra(int source) {
        int[] distances = new int[vertices];
        boolean[] visited = new boolean[vertices];
        PriorityQueue<Node> pq = new PriorityQueue<>();

        // Initialize distances
        Arrays.fill(distances, Integer.MAX_VALUE);
        distances[source] = 0;

        pq.offer(new Node(source, 0));

        while (!pq.isEmpty()) {
            Node current = pq.poll();
            int currentVertex = current.vertex;

            if (visited[currentVertex]) continue;

            visited[currentVertex] = true;

            // Check all neighbors
            for (Edge edge : adjacencyList.get(currentVertex)) {
                int neighbor = edge.destination;
                int weight = edge.weight;

                if (!visited[neighbor]) {
                    int newDistance = distances[currentVertex] + weight;

                    if (newDistance < distances[neighbor]) {
                        distances[neighbor] = newDistance;
                        pq.offer(new Node(neighbor, newDistance));
                    }
                }
            }
        }

        return distances;
    }

    public void printShortestPaths(int source) {
        int[] distances = dijkstra(source);

        System.out.println("Shortest distances from vertex " + source + ":");
        for (int i = 0; i < vertices; i++) {
            if (distances[i] == Integer.MAX_VALUE) {
                System.out.println("Vertex " + i + ": No path");
            } else {
                System.out.println("Vertex " + i + ": " + distances[i]);
            }
        }
    }

    public static void main(String[] args) {
        DijkstraAlgorithm graph = new DijkstraAlgorithm(5);
        graph.addEdge(0, 1, 4);
        graph.addEdge(0, 2, 2);
        graph.addEdge(1, 2, 1);
        graph.addEdge(1, 3, 5);
        graph.addEdge(2, 3, 8);
        graph.addEdge(2, 4, 10);
        graph.addEdge(3, 4, 2);

        graph.printShortestPaths(0);
    }
}`,
      description: 'Dijkstra\'s algorithm finds the shortest paths from a source vertex to all other vertices in a weighted graph with non-negative edge weights.',
      bestCase: 'O((V + E) log V)',
      averageCase: 'O((V + E) log V)',
      worstCase: 'O((V + E) log V)',
      spaceComplexity: 'O(V)',
      keyPoints: [
        'Uses a priority queue (min-heap) for efficiency',
        'Greedy algorithm that always selects minimum distance',
        'Works only with non-negative edge weights',
        'Produces shortest path tree from source'
      ],
      useCases: [
        'GPS navigation and route planning',
        'Network routing protocols',
        'Social network analysis',
        'Game pathfinding',
        'Flight connection optimization'
      ]
    },

    // Tree Algorithm Implementations
    'inorder': {
      name: 'Inorder Tree Traversal',
      code: `import java.util.*;

public class InorderTraversal {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode(int val) {
            this.val = val;
            this.left = null;
            this.right = null;
        }
    }

    public void inorderRecursive(TreeNode root) {
        if (root != null) {
            inorderRecursive(root.left);    // Visit left
            System.out.print(root.val + " "); // Visit root
            inorderRecursive(root.right);   // Visit right
        }
    }

    public void inorderIterative(TreeNode root) {
        Stack<TreeNode> stack = new Stack<>();
        TreeNode current = root;

        System.out.print("Inorder traversal: ");
        while (current != null || !stack.isEmpty()) {
            while (current != null) {
                stack.push(current);
                current = current.left;
            }

            current = stack.pop();
            System.out.print(current.val + " ");
            current = current.right;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        InorderTraversal tree = new InorderTraversal();
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        root.left.right = new TreeNode(5);

        tree.inorderIterative(root);
    }
}`,
      description: 'Inorder traversal visits nodes in Left-Root-Right order. For BST, produces sorted output.',
      bestCase: 'O(n)',
      averageCase: 'O(n)',
      worstCase: 'O(n)',
      spaceComplexity: 'O(h)',
      keyPoints: [
        'Visits left subtree, then root, then right subtree',
        'Produces sorted output for BST',
        'Can be implemented recursively or iteratively'
      ],
      useCases: [
        'Getting sorted sequence from BST',
        'Expression tree evaluation',
        'Syntax tree processing'
      ]
    },

    'preorder': {
      name: 'Preorder Tree Traversal',
      code: `import java.util.*;

public class PreorderTraversal {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode(int val) {
            this.val = val;
        }
    }

    public void preorderRecursive(TreeNode root) {
        if (root != null) {
            System.out.print(root.val + " "); // Visit root
            preorderRecursive(root.left);     // Visit left
            preorderRecursive(root.right);    // Visit right
        }
    }

    public void preorderIterative(TreeNode root) {
        if (root == null) return;

        Stack<TreeNode> stack = new Stack<>();
        stack.push(root);

        System.out.print("Preorder traversal: ");
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            System.out.print(node.val + " ");

            if (node.right != null) {
                stack.push(node.right);
            }
            if (node.left != null) {
                stack.push(node.left);
            }
        }
        System.out.println();
    }

    public static void main(String[] args) {
        PreorderTraversal tree = new PreorderTraversal();
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        root.left.right = new TreeNode(5);

        tree.preorderIterative(root);
    }
}`,
      description: 'Preorder traversal visits nodes in Root-Left-Right order. Useful for tree copying.',
      bestCase: 'O(n)',
      averageCase: 'O(n)',
      worstCase: 'O(n)',
      spaceComplexity: 'O(h)',
      keyPoints: [
        'Visits root first, then left and right subtrees',
        'Root is processed before its children',
        'Natural for tree copying operations'
      ],
      useCases: [
        'Tree copying and cloning',
        'Tree serialization',
        'Prefix expression evaluation'
      ]
    },

    'postorder': {
      name: 'Postorder Tree Traversal',
      code: `import java.util.*;

public class PostorderTraversal {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode(int val) {
            this.val = val;
        }
    }

    public void postorderRecursive(TreeNode root) {
        if (root != null) {
            postorderRecursive(root.left);    // Visit left
            postorderRecursive(root.right);   // Visit right
            System.out.print(root.val + " "); // Visit root
        }
    }

    public void postorderIterative(TreeNode root) {
        if (root == null) return;

        Stack<TreeNode> stack = new Stack<>();
        TreeNode lastVisited = null;
        TreeNode current = root;

        System.out.print("Postorder traversal: ");
        while (!stack.isEmpty() || current != null) {
            if (current != null) {
                stack.push(current);
                current = current.left;
            } else {
                TreeNode peekNode = stack.peek();
                if (peekNode.right != null && lastVisited != peekNode.right) {
                    current = peekNode.right;
                } else {
                    System.out.print(peekNode.val + " ");
                    lastVisited = stack.pop();
                }
            }
        }
        System.out.println();
    }

    public int calculateHeight(TreeNode root) {
        if (root == null) return -1;

        int leftHeight = calculateHeight(root.left);
        int rightHeight = calculateHeight(root.right);

        return Math.max(leftHeight, rightHeight) + 1;
    }

    public static void main(String[] args) {
        PostorderTraversal tree = new PostorderTraversal();
        TreeNode root = new TreeNode(1);
        root.left = new TreeNode(2);
        root.right = new TreeNode(3);
        root.left.left = new TreeNode(4);
        root.left.right = new TreeNode(5);

        tree.postorderIterative(root);
        System.out.println("Tree height: " + tree.calculateHeight(root));
    }
}`,
      description: 'Postorder traversal visits nodes in Left-Right-Root order. Children processed before parent.',
      bestCase: 'O(n)',
      averageCase: 'O(n)',
      worstCase: 'O(n)',
      spaceComplexity: 'O(h)',
      keyPoints: [
        'Visits children before parent',
        'Bottom-up processing approach',
        'Useful for tree deletion and cleanup'
      ],
      useCases: [
        'Tree deletion and memory cleanup',
        'Calculating tree properties',
        'Postfix expression evaluation'
      ]
    },

    'bst-search': {
      name: 'Binary Search Tree Search',
      code: `public class BSTSearch {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode(int val) {
            this.val = val;
        }
    }

    public boolean searchRecursive(TreeNode root, int target) {
        if (root == null) return false;

        if (root.val == target) return true;

        if (target < root.val) {
            return searchRecursive(root.left, target);
        } else {
            return searchRecursive(root.right, target);
        }
    }

    public boolean searchIterative(TreeNode root, int target) {
        TreeNode current = root;

        while (current != null) {
            if (current.val == target) {
                return true;
            } else if (target < current.val) {
                current = current.left;
            } else {
                current = current.right;
            }
        }
        return false;
    }

    public TreeNode insert(TreeNode root, int val) {
        if (root == null) {
            return new TreeNode(val);
        }

        if (val < root.val) {
            root.left = insert(root.left, val);
        } else if (val > root.val) {
            root.right = insert(root.right, val);
        }

        return root;
    }

    public static void main(String[] args) {
        BSTSearch bst = new BSTSearch();
        TreeNode root = null;

        root = bst.insert(root, 50);
        root = bst.insert(root, 30);
        root = bst.insert(root, 70);
        root = bst.insert(root, 20);
        root = bst.insert(root, 40);

        System.out.println("Search 30: " + bst.searchIterative(root, 30));
        System.out.println("Search 60: " + bst.searchIterative(root, 60));
    }
}`,
      description: 'BST search efficiently finds elements using the binary search tree property.',
      bestCase: 'O(log n)',
      averageCase: 'O(log n)',
      worstCase: 'O(n)',
      spaceComplexity: 'O(1) iterative, O(h) recursive',
      keyPoints: [
        'Uses BST property: left < root < right',
        'Eliminates half of search space at each step',
        'Performance depends on tree balance'
      ],
      useCases: [
        'Database indexing and querying',
        'Dictionary operations',
        'Range queries'
      ]
    },

    'bst-insert': {
      name: 'Binary Search Tree Insert',
      code: `public class BSTInsert {
    static class TreeNode {
        int val;
        TreeNode left;
        TreeNode right;

        TreeNode(int val) {
            this.val = val;
        }
    }

    public TreeNode insertRecursive(TreeNode root, int val) {
        if (root == null) {
            return new TreeNode(val);
        }

        if (val < root.val) {
            root.left = insertRecursive(root.left, val);
        } else if (val > root.val) {
            root.right = insertRecursive(root.right, val);
        }

        return root;
    }

    public TreeNode insertIterative(TreeNode root, int val) {
        if (root == null) {
            return new TreeNode(val);
        }

        TreeNode current = root;
        TreeNode parent = null;

        while (current != null) {
            parent = current;
            if (val < current.val) {
                current = current.left;
            } else if (val > current.val) {
                current = current.right;
            } else {
                return root; // Value exists
            }
        }

        if (val < parent.val) {
            parent.left = new TreeNode(val);
        } else {
            parent.right = new TreeNode(val);
        }

        return root;
    }

    public void inorderTraversal(TreeNode root) {
        if (root != null) {
            inorderTraversal(root.left);
            System.out.print(root.val + " ");
            inorderTraversal(root.right);
        }
    }

    public static void main(String[] args) {
        BSTInsert bst = new BSTInsert();
        TreeNode root = null;

        root = bst.insertRecursive(root, 50);
        root = bst.insertRecursive(root, 30);
        root = bst.insertRecursive(root, 70);
        root = bst.insertRecursive(root, 20);
        root = bst.insertRecursive(root, 40);

        System.out.print("BST Inorder: ");
        bst.inorderTraversal(root);
        System.out.println();
    }
}`,
      description: 'BST insertion maintains the binary search tree property while adding new nodes.',
      bestCase: 'O(log n)',
      averageCase: 'O(log n)',
      worstCase: 'O(n)',
      spaceComplexity: 'O(1) iterative, O(h) recursive',
      keyPoints: [
        'Maintains BST property during insertion',
        'New nodes are always inserted as leaves',
        'Can cause tree to become unbalanced'
      ],
      useCases: [
        'Building search trees from data',
        'Dynamic data insertion',
        'Maintaining sorted collections'
      ]
    }
  };

    // ...existing code...
    copyCode(): void {
        const code = this.code;
        navigator.clipboard.writeText(code).then(() => {
            this.copied = true;
            setTimeout(() => {
                this.copied = false;
            }, 2000);
        });
    }

    toggleExpanded(): void {
        this.expanded = !this.expanded;
    }

    getAlgorithmDescription(): string {
        return this.getCurrentAlgorithm()?.description ?? '';
    }

    getBestCase(): string {
        return this.getCurrentAlgorithm()?.bestCase ?? '';
    }

    getAverageCase(): string {
        return this.getCurrentAlgorithm()?.averageCase ?? '';
    }

    getWorstCase(): string {
        return this.getCurrentAlgorithm()?.worstCase ?? '';
    }

    getSpaceComplexity(): string {
        return this.getCurrentAlgorithm()?.spaceComplexity ?? '';
    }

    getKeyPoints(): string[] {
        return this.getCurrentAlgorithm()?.keyPoints ?? [];
    }

    getUseCases(): string[] {
        return this.getCurrentAlgorithm()?.useCases ?? [];
    }

    private getCurrentAlgorithm(): AlgorithmInfo | undefined {
        return this.algorithmData[this.algorithmId];
    }
}
