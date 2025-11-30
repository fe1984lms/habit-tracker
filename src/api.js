const API_URL = 'https://editoraverter.com/api';

export const fetchHabits = async () => {
  const response = await fetch(`${API_URL}/habits.php`);
  return response.json();
};

export const createHabit = async (habit) => {
  const response = await fetch(`${API_URL}/habits.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(habit)
  });
  return response.json();
};

export const toggleCompletion = async (habitId, date) => {
  const response = await fetch(`${API_URL}/completions.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ habit_id: habitId, date })
  });
  return response.json();
};

export const deleteCompletion = async (habitId, date) => {
  const response = await fetch(`${API_URL}/completions.php`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ habit_id: habitId, date })
  });
  return response.json();
};