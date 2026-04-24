import { useState, useRef, useEffect } from 'react';
import './VoiceAI.css';

const VoiceAI = () => {
  const [inputText, setInputText] = useState('');
  const [chat, setChat] = useState([
    { sender: 'ai', text: "Welcome to McDonald's! What can I get for you today? (Try adding bacon to your ice cream)" }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chat]);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input. Please use Chrome or Edge.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      if (event.results && event.results[0] && event.results[0][0]) {
        const transcript = event.results[0][0].transcript;
        
        // Auto-submit after voice input
        setChat(prev => [...prev, { sender: 'user', text: transcript }]);
        handleProcessOrder(transcript);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        alert("Microphone access was denied. Please allow microphone permissions in your browser.");
      } else if (event.error === 'no-speech') {
        alert("No speech was detected. Please make sure your microphone is working and try again.");
      } else {
        alert(`Microphone error: ${event.error}`);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (e) {
      console.error(e);
      alert("Failed to start recording. Please try again.");
      setIsListening(false);
    }
  };

  const handleProcessOrder = (text) => {
    setIsProcessing(true);
    
    setTimeout(() => {
      const lowerText = text.toLowerCase();

      // Check if we are waiting for a yes/no response to an order
      if (awaitingConfirmation) {
        if (lowerText.includes('yes') || lowerText.includes('correct') || lowerText.includes('yeah') || lowerText.includes('yep')) {
          setChat(prev => [...prev, { 
            sender: 'ai', 
            text: "Great! Your order is confirmed. Please pull forward to the first window." 
          }]);
          setAwaitingConfirmation(false);
        } else if (lowerText.includes('no') || lowerText.includes('wrong') || lowerText.includes('nope')) {
          setChat(prev => [...prev, { 
            sender: 'ai', 
            text: "My apologies. Let's start over. What would you like to order?" 
          }]);
          setAwaitingConfirmation(false);
        } else {
          setChat(prev => [...prev, { 
            sender: 'ai', 
            text: "I'm sorry, I didn't understand. Was that order correct? Please say yes or no." 
          }]);
        }
        setIsProcessing(false);
        return;
      }

      let recognizedItems = [];
      let isError = false;

      // Simple NLP rule simulation
      if (lowerText.includes('mac')) recognizedItems.push('Big Mac');
      if (lowerText.includes('fries') || lowerText.includes('fry')) recognizedItems.push('Medium Fries');
      if (lowerText.includes('ice cream') || lowerText.includes('cone') || lowerText.includes('mcflurry')) {
        recognizedItems.push('Vanilla Ice Cream');
      }
      if (lowerText.includes('coke') || lowerText.includes('soda')) recognizedItems.push('Coca-Cola');

      // The Context Error Simulation
      if (lowerText.includes('bacon')) {
        if (recognizedItems.includes('Vanilla Ice Cream')) {
          recognizedItems = recognizedItems.filter(item => item !== 'Vanilla Ice Cream');
          recognizedItems.push('Vanilla Ice Cream topped with Crispy Bacon');
          isError = true;
        } else {
          recognizedItems.push('Side of Bacon');
        }
      }

      let responseText = '';
      if (recognizedItems.length === 0) {
        responseText = "I'm sorry, I didn't quite catch that. Could you repeat?";
      } else {
        responseText = `Okay, I have: ${recognizedItems.join(', ')}. Is that correct?`;
        setAwaitingConfirmation(true);
      }

      setChat(prev => [...prev, { 
        sender: 'ai', 
        text: responseText, 
        isError,
        items: recognizedItems
      }]);
      
      setIsProcessing(false);
    }, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setChat(prev => [...prev, { sender: 'user', text: inputText }]);
    handleProcessOrder(inputText);
    setInputText('');
  };

  return (
    <div className="glass-panel vai-container">
      <div className="panel-header">
        <div className="panel-icon">🎙️</div>
        <div className="panel-title">
          <h2>Automated Order Taker</h2>
          <p>Voice AI NLP Simulation (IBM AOT)</p>
        </div>
      </div>

      <div className="chat-window">
        {chat.map((msg, index) => (
          <div key={index} className={`message-wrapper ${msg.sender}`}>
            <div className={`message ${msg.sender} ${msg.isError ? 'error' : ''}`}>
              {msg.text}
            </div>
            {msg.isError && (
              <div className="error-note">
                ⚠️ NLP Boundary Failure: Failed to apply modifiers to correct item.
              </div>
            )}
            {msg.items && !msg.isError && msg.items.length > 0 && (
              <div className="success-note">
                ✓ Parsed: {msg.items.join(' | ')}
              </div>
            )}
          </div>
        ))}
        {isProcessing && (
          <div className="message-wrapper ai processing">
            <div className="message ai">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
            <div className="processing-text">Processing Speech to Text...</div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <form className="input-area" onSubmit={handleSubmit}>
        <button 
          type="button" 
          className={`mic-btn ${isListening ? 'listening' : ''}`}
          onClick={toggleListening}
          title="Click to speak"
        >
          {isListening ? '🛑' : '🎤'}
        </button>
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isListening ? "Listening..." : "Type or speak your order..."} 
          disabled={isProcessing || isListening}
        />
        <button type="submit" disabled={isProcessing || (!inputText.trim() && !isListening)} className="send-btn">
          Send
        </button>
      </form>
    </div>
  );
};

export default VoiceAI;
