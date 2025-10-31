import io from 'socket.io-client'
import { Button } from './components/Button';

function App() {
      const socket = io('http://localhost:8000'); // Connect to your server


  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-gray-700 mb-6">IoT Dashboard</h1>
      <p className="text-xl mb-6 text-gray-600">Led is OFF</p>
      <Button onClick={() => socket.emit('led_on')} >
        Led ON
      </Button>
      <br/>
      <Button onClick={() => socket.emit('led_on')} >
        Led OFF
      </Button>
    </div>
  )
}

export default App
