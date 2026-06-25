# Notification System Design

## 1. Algorithm Overview
The objective of this algorithm is to extract the top `N` highest-priority notifications from a raw API feed. Priority is not a static value; it is calculated dynamically based on a combination of **Categorical Weight** and **Recency**.

The formula used is:
`Total Priority Score = Weight Score + Recency Score`

* **Weight Score:** Notifications are strictly tiered by type. `Placement` notifications are the most critical (3000 points), followed by `Result` (2000 points), and `Event` (1000 points). This ensures that a very old placement notification will still generally outrank a brand-new event notification, adhering to standard campus priorities.
* **Recency Score:** Time decay is applied. The system calculates the age of the notification in hours. A base score is established (e.g., 500), and the age in hours is subtracted from it. Newer notifications retain more of their base recency score.

## 2. Time and Space Complexity
* **Time Complexity:** $\mathcal{O}(N \log N)$. Fetching the data and calculating the priority score for each item takes $\mathcal{O}(N)$ time. However, sorting the entire array of notifications to find the top items requires $\mathcal{O}(N \log N)$ time, making it the dominant factor. 
* **Space Complexity:** $\mathcal{O}(N)$. The algorithm stores the list of fetched notifications in memory to perform the sorting and slicing.

## 3. Data Structures
* **Array of Objects:** The raw feed is stored as an array of JSON objects.
* **Context/Set (Frontend):** In the React implementation, a `Set` data structure is used to track `viewedNotifications`. A Set is ideal here because lookups (`set.has(id)`) operate in $\mathcal{O}(1)$ constant time, which is highly efficient for rendering UI conditional styling.

## 4. Future Improvements
* **Pagination/Lazy Loading:** Currently, the algorithm fetches data and sorts it in memory. If the notification volume grows to tens of thousands, we should pass the priority sorting logic to the backend database (e.g., using SQL `ORDER BY` clauses) and only request `LIMIT 10` on the frontend.
* **Min-Heap for Top K Elements:** If we strictly only ever need the top 10 notifications from a massive dataset locally, maintaining a Min-Heap of size $K$ (where $K=10$) would reduce the time complexity from $\mathcal{O}(N \log N)$ to $\mathcal{O}(N \log K)$.