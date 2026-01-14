import { useEffect, useState } from 'react';
import { getHello } from './api/backend';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    getHello()
      .then(data => setMessage(data.message))
      .catch(() => setMessage('Error connecting to backend'));
  }, []);

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600">
        {message || 'Loading...'}
      </h1>
    </div>
  );
}

export default App;
