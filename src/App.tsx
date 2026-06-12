import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { ConceptsPage } from './pages/ConceptsPage';
import { DashboardPage } from './pages/DashboardPage';
import { TasksPage } from './pages/TasksPage';
import { FeatureRoute } from './routes/FeatureRoute';

export default function App() {
  return (
    <>
      <header className="app-header">
        <NavLink className="brand" to="/">
          <span className="brand-mark">R</span>
          <span>
            <strong>React Referencia</strong>
            <small>Conceitos essenciais em uma app funcional</small>
          </span>
        </NavLink>

        <nav className="main-nav" aria-label="Navegacao principal">
          <NavLink to="/" end>
            Painel
          </NavLink>
          <NavLink to="/tarefas">Tarefas</NavLink>
          <NavLink to="/conceitos">Conceitos</NavLink>
        </nav>
      </header>

      <main className="app-shell">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route
            path="/tarefas"
            element={
              <FeatureRoute enabled>
                <TasksPage />
              </FeatureRoute>
            }
          />
          <Route path="/conceitos" element={<ConceptsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
