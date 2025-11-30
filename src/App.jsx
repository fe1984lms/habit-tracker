import { useState, useEffect } from 'react';
import { fetchHabits, createHabit, toggleCompletion, deleteCompletion } from './api';
import './App.css';

function App() {
  const [habits, setHabits] = useState([]);
  const [completions, setCompletions] = useState({});
  const [newHabit, setNewHabit] = useState('');
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const data = await fetchHabits();
      const habitsList = data.habits || [];
      setHabits(habitsList);
      
      // Carregar completions de hoje para cada hábito
      const completionsData = {};
      for (const habit of habitsList) {
        const response = await fetch(`https://editoraverter.com/api/completions.php?habit_id=${habit.id}`);
        const compData = await response.json();
        const todayCompletion = compData.completions?.find(c => c.completed_date === today);
        completionsData[habit.id] = !!todayCompletion;
      }
      setCompletions(completionsData);
    } catch (error) {
      console.error('Erro ao carregar hábitos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddHabit = async (e) => {
    e.preventDefault();
    if (!newHabit.trim()) return;

    try {
      await createHabit({ title: newHabit, color: '#3b82f6' });
      setNewHabit('');
      loadHabits();
    } catch (error) {
      console.error('Erro ao criar hábito:', error);
    }
  };

  const handleToggle = async (habitId) => {
    const isCompleted = completions[habitId];
    
    try {
      if (isCompleted) {
        await deleteCompletion(habitId, today);
      } else {
        await toggleCompletion(habitId, today);
      }
      
      setCompletions(prev => ({
        ...prev,
        [habitId]: !isCompleted
      }));
    } catch (error) {
      console.error('Erro ao marcar hábito:', error);
    }
  };

  const getTodayDate = () => {
    return new Date().toLocaleDateString('pt-BR', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return <div className="app">Carregando...</div>;
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🎯 Meus Hábitos</h1>
        <p className="date">{getTodayDate()}</p>
      </header>

      <form onSubmit={handleAddHabit} className="add-form">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Novo hábito..."
          className="input"
        />
        <button type="submit" className="btn-add">Adicionar</button>
      </form>

      <div className="habits-list">
        {habits.length === 0 ? (
          <p className="empty">Nenhum hábito ainda. Adicione um acima! 👆</p>
        ) : (
          habits.map((habit) => (
            <div key={habit.id} className="habit-card">
              <div className="habit-info">
                <h3>{habit.title}</h3>
                {habit.description && <p>{habit.description}</p>}
              </div>
              <button
                onClick={() => handleToggle(habit.id)}
                className={`btn-check ${completions[habit.id] ? 'completed' : ''}`}
              >
                ✓
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;