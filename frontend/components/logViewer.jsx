import React from 'react';

const LogViewer = ({ setShowLogs, logs }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

      <div className="bg-gray-900 w-11/12 max-w-2xl h-3/4 rounded-lg shadow-lg flex flex-col overflow-hidden">
        
        <div className="flex justify-between items-center bg-black p-4 border-b border-gray-700">
            <h2 className="text-white text-lg font-bold">Logs</h2>
            <button
                onClick={() => setShowLogs(false)}
                className="text-white bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition cursor-pointer"
            >
                Close
            </button>
        </div>

        {/* Logs container */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2">
            {logs.length === 0 ? (
                <p className="text-gray-400">No logs yet...</p>
            ) : (
                logs.map((item, idx) => (
                <p key={idx} className="text-white font-mono text-sm break-words bg-white/10 p-2">
                    {item}
                </p>
                ))
            )}
        </div>
      </div>
    </div>
  );
};

export default LogViewer;
