const API_KEY = "https://gwpbvgaf2k.execute-api.ap-south-1.amazonaws.com/Prod"; // Replace with your actual API key
const BASE_URL = "https://gwpbvgaf2k.execute-api.ap-south-1.amazonaws.com/Prod";

const headers = {
  "x-api-key": API_KEY,
  "Content-Type": "application/json",
};

// Helper function to handle fetch requests
const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      headers: {
        ...headers,
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

export const getTodos = () =>
  apiRequest(`${BASE_URL}/todos`);

export const getTodoById = (id) =>
  apiRequest(`${BASE_URL}/todos/${id}`);

export const createTodo = (todo) =>
  apiRequest(`${BASE_URL}/todos`, {
    method: 'POST',
    body: JSON.stringify(todo),
  });

export const updateTodo = (id, todo) =>
  apiRequest(`${BASE_URL}/todos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(todo),
  });

export const deleteTodo = (id) =>
  apiRequest(`${BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  });
