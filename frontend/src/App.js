import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { Workflow, Sparkles } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      {/* Navbar Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon">
            <Workflow size={20} color="#8B5CF6" />
          </div>
          <div>
            <h1 className="brand-title">VectorShift <span className="brand-subtitle">Pipeline Builder</span></h1>
          </div>
        </div>

        <div className="header-badge">
          <Sparkles size={14} color="#F59E0B" />
          <span>Technical Assessment</span>
        </div>
      </header>

      {/* Main Flow Content */}
      <main className="app-main">
        <PipelineToolbar />
        <PipelineUI />
        <SubmitButton />
      </main>
    </div>
  );
}

export default App;
