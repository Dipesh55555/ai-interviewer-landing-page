export const TEST_CASES = [
  { name: "Test Case 1", status: "pass", selected: true },
  { name: "Test Case 2", status: "pass", selected: false },
  { name: "Test Case 3", status: "pass", selected: false },
  { name: "Test Case 4", status: "pass", selected: false },
];

// Constants for animation
export const VIEWPORT_THRESHOLD_FOR_CODE_LINE = 0.3; // How much of the element needs to be in viewport (0-1)
export const SCROLL_OFFSET_FOR_CODE_LINE = 50; // Pixels to scroll past the element before it becomes visible

// Pre-processed code content - split into lines for better performance
export const CODE_CONTENT_LINES = [
  '<span class="keyword">from</span> typing <span class="keyword">import</span> List',
  '<span class="keyword">import</span> heapq',
  "", // Empty string represents a line break
  '<span class="comment"># Return a size-k min-heap containing the k largest elements of nums.</span>',
  '<span class="keyword">def</span><span class="function"> build_k_largest_min_heap</span>(nums: List[<span class="keyword">int</span>], k: <span class="keyword">int</span>) → List[<span class="keyword">int</span>]:',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="keyword">if not </span><span class="number">1</span> <= k <= <span class="keyword">len</span>(nums):',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="keyword">raise</span> ValueError("k must be between 1 and len(nums)")',
  "",
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="comment"># Create a min-heap of the first k elements</span>',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span>heap = nums[:k]',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span>heapq.heapify(heap)',
  "",
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="comment"># Process the remaining elements</span>',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="keyword">for</span> num <span class="keyword">in</span> nums[k:]:',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="keyword">if</span> num > heap[<span class="number">0</span>]:',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>heapq.heappushpop(heap, num)',
  "",
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="keyword">return</span> heap',
];

export const CODE_CONTENT_LINES_2 = [
  '<span class="comment"># Return the k-th largest element in nums.</span>',
  '<span class="keyword">def</span><span class="function"> findKthLargest</span>(nums: List[<span class="keyword">int</span>], k: <span class="keyword">int</span>) → <span class="keyword">int</span>:',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span>heap = build_k_largest_min_heap(nums, k)',
  '<span class="spaces">&nbsp;&nbsp;&nbsp;&nbsp;</span><span class="keyword">return</span> heap[<span class="number">0</span>]',
];

export const CHAT_MESSAGES = [
  {
    type: "bot",
    messages: [
      "Hello! I'll be your AI interviewer for today. Welcome to this coding round.",
      "I'll guide you through this round. Please feel free to ask me any questions, clarifications as required",
      "Alright, here's your question!",
    ],
    display: true,
    tab: 0,
  },
  {
    type: "problem-statement",
    messages: [
      {
        html: `<div class="problem-statement">
            <div class="problem-header">
              <svg width="19" height="19" viewBox="0 0 16 16" fill="none">
                <path d="M10.3776 10.3418H5.95703" stroke="#D6D7E4" stroke-width="0.918403" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10.3776 7.77734H5.95703" stroke="#D6D7E4" stroke-width="0.918403" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M7.64383 5.2207H5.95703" stroke="#D6D7E4" stroke-width="0.918403" stroke-linecap="round" stroke-linejoin="round"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M10.4957 2.0918C10.4957 2.0918 5.79533 2.09425 5.78799 2.09425C4.09812 2.10465 3.05176 3.21653 3.05176 4.91252V10.5429C3.05176 12.2475 4.10608 13.3637 5.81064 13.3637C5.81064 13.3637 10.5104 13.3618 10.5184 13.3618C12.2082 13.3514 13.2552 12.2389 13.2552 10.5429V4.91252C13.2552 3.20796 12.2003 2.0918 10.4957 2.0918Z" stroke="#D6D7E4" stroke-width="0.918403" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span class="problem-title">Find the Kth Largest Element</span>
            </div>
            <div class="problem-content">
              <p class="problem-description">
                Write a function <code>findKthLargest(nums: List[int], k: int) → int</code> that returns the Kth largest element in an unsorted array.
              </p>
              <br />
              <p class="problem-description">
                The function will take two inputs<br />
                <code>nums:</code> An array of integers<br />
                <code>k:</code> An integer <code>k</code>
              </p>
              <br />
              <p class="problem-description">
                The function should return the Kth largest element from the array as the output.
              </p>
              <div class="sample-io">
                <div class="sample-input">
                  <h5>Sample Input</h5>
                  <code>nums = [3, 2, 1, 5, 6, 4], k = 2</code>
                </div>
                <div class="sample-output">
                  <h5>Sample Output</h5>
                  <code>5</code>
                </div>
              </div>
            </div>
          </div>`,
      },
    ],
    tab: 0,
    display: true,
  },
  {
    type: "bot",
    messages: [
      "If you're not sure where to start, feel free to discuss your approach with me.",
    ],
    tab: 0,
    display: true,
  },
  {
    type: "user",
    message: "I'm thinking of sorting the array in descending order",
    tab: 0,
    display: false,
  },
  {
    type: "bot",
    messages: [
      "That's good. Sorting the array may help you access the Kth largest element",
    ],
    tab: 0,
    display: false,
  },
  {
    type: "user",
    message: "I'm stuck on one of the test cases",
    tab: 1,
    display: false,
  },
  {
    type: "bot",
    messages: [
      "I see, here's a hint for you",
      {
        html: `Validate the input <code>k</code> to ensure <code>1 ≤ k ≤ len(nums)</code> before proceeding with the algorithm. This ensures the function handles invalid cases gracefully.`,
      },
    ],
    tab: 1,
    display: false,
  },
  {
    type: "integrity-warning",
    message: "Tab Switch Detected",
    tab: 2,
    display: false,
  },
  {
    type: "bot",
    messages: [
      "Kindly refrain from switching tabs during the remainder of the interview",
    ],
    tab: 2,
    display: false,
  },
  {
    type: "bot",
    messages: ["What is the time complexity of your solution?"],
    display: false,
    tab: 3,
  },
  {
    type: "user",
    message:
      "The time complexity of sorting the array is O(n log n), where n is the length of the array. Accessing the k-th element is O(1), so the overall time complexity is O(n log n).",
    tab: 3,
    display: false,
  },
];
