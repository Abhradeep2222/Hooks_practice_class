// Take an input field, write something, and submit — then display the data in a popup using useState

import { useState } from 'react'

function UseStateInputFiled() {
    const [inputValue, setInputValue] = useState(""); // State to hold input value
    const [showPopup, setShowPopup] = useState(false); // State to control popup visibility

    const handleSubmit = (e) => {
        e.preventDefault();// synthetic event
        setShowPopup(true);
        console.log(inputValue);
        
        
        //blank form submit then not show popup
        if (inputValue.trim() === "") {
            setShowPopup(false);
            return;
        }
        
        alert(inputValue);
    };

    return (
        <>
            <div style={{ marginBottom: '20px', fontSize: '24px', fontWeight: 'bold' ,padding: 'inherit'}}>
            <form onSubmit={handleSubmit}>  
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type something..." />
                <button type="submit">Submit</button>
            </form>
            </div>

            {showPopup && (
                <div
                    className="popup"
                    style={{
                        position: 'fixed',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        padding: '20px',
                        backgroundColor: '#fff',
                        boxShadow: '0 0 10px rgba(0,0,0,0.3)',
                        zIndex: 1000,
                    }}
                >
                    <p>{inputValue}</p>
                    <button onClick={() => { setShowPopup(false); setInputValue(""); }}>Close</button>
                </div>
            )}  
        </>
    )
}

export default UseStateInputFiled;
