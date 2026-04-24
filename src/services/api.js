export const fetchUsers = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }
    return response.json();
};

// Create the promise once to avoid re-fetching on every render
// In a real app, this might come from a cache or state management
export const usersPromise = fetchUsers();
