
const Button = () => {
  return (
    <button 
      style={{ 
        padding: '10px 20px', 
        backgroundColor: '#646cff', 
        color: 'white', 
        border: 'none', 
        borderRadius: '8px',
        cursor: 'pointer'
      }}
      onClick={() => alert('Hello từ Vite Remote!')}
    >
      Vite Remote Button
    </button>
  );
};

export default Button;