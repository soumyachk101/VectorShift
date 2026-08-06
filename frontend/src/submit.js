// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { Play, CheckCircle2, AlertTriangle, X, Loader2 } from 'lucide-react';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const [loading, setLoading] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nodes: nodes,
          edges: edges,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status ${response.status}`);
      }

      const data = await response.json();
      setModalData(data);
    } catch (err) {
      console.error('Failed to parse pipeline:', err);
      setErrorMsg(err.message || 'Could not connect to backend server at http://127.0.0.1:8000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-container">
        <button 
          type="button" 
          className="submit-btn" 
          onClick={handleSubmit} 
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              <span>Analyzing Pipeline...</span>
            </>
          ) : (
            <>
              <Play size={16} fill="currentColor" />
              <span>Submit Pipeline</span>
            </>
          )}
        </button>
      </div>

      {/* Result Alert / Modal */}
      {(modalData || errorMsg) && (
        <div className="modal-overlay" onClick={() => { setModalData(null); setErrorMsg(''); }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {errorMsg ? (
                  <AlertTriangle color="#EF4444" size={24} />
                ) : modalData?.is_dag ? (
                  <CheckCircle2 color="#10B981" size={24} />
                ) : (
                  <AlertTriangle color="#F59E0B" size={24} />
                )}
                <h3>{errorMsg ? 'Execution Error' : 'Pipeline Analysis Results'}</h3>
              </div>
              <button className="modal-close" onClick={() => { setModalData(null); setErrorMsg(''); }}>
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              {errorMsg ? (
                <div className="error-alert">
                  <p>{errorMsg}</p>
                  <span style={{ fontSize: '12px', color: '#94A3B8' }}>
                    Ensure the FastAPI backend server is running via `uvicorn main:app --reload` inside the /backend directory.
                  </span>
                </div>
              ) : (
                <div className="results-grid">
                  <div className="result-card">
                    <span className="result-label">Nodes Count</span>
                    <span className="result-value">{modalData.num_nodes}</span>
                  </div>

                  <div className="result-card">
                    <span className="result-label">Edges Count</span>
                    <span className="result-value">{modalData.num_edges}</span>
                  </div>

                  <div className="result-card full-width">
                    <span className="result-label">DAG Structure Status</span>
                    <div className={`status-badge ${modalData.is_dag ? 'status-dag' : 'status-cycle'}`}>
                      {modalData.is_dag ? (
                        <>
                          <CheckCircle2 size={16} />
                          <span>Valid Directed Acyclic Graph (DAG)</span>
                        </>
                      ) : (
                        <>
                          <AlertTriangle size={16} />
                          <span>Contains Cyclic Dependencies (Not a DAG)</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="modal-btn-primary" onClick={() => { setModalData(null); setErrorMsg(''); }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
