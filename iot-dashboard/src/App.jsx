import  io from 'socket.io-client'
import { Button } from './components/Button';
import { useEffect } from 'react';

function App() {
  const socket = io('http://localhost:8000');
  
  useEffect(() => {
    socket.on("connect", () => console.log("Connected to server"));
    return () => {
      socket.on("disconnect", () => console.log("Server disconnected") );
    }
  }, [socket]);
      
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-gray-700 mb-6">IoT Dashboard</h1>
      <p className="text-xl mb-6 text-gray-600">Led is OFF</p>
      <div className='flex gap-6'>
        <Button onClick={() => socket.emit('led_on')} >
          Led ON
        </Button>
        <Button onClick={() => socket.emit('led_off')} >
          Led OFF
        </Button>
      </div>
    </div>
  )
}

export default App
