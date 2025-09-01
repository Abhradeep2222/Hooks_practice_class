// How do you manage a list of items (e.g., todos) with using useState using input field


import { useState } from "react";



export default function UseStateManageList() {
  const [items, setItems] = useState([]);  // Initialize state with an empty array
  const [inputValue, setInputValue] = useState(""); // State for the input field

  const addItem = () => {
    if (inputValue.trim() !== "") { // Check if input is not empty
      setItems([...items, inputValue]); // Add new item to the list
      setInputValue(""); // Clear the input field
      // This adds the new item to the list and clears the input field
      // This is important for maintaining the correct list of items.
    }
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Define styles as a variable    
  const styles = {
    ul: {
      listStyleType: "none",
      padding: 0,
    },
    li: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "8px 12px",
      borderBottom: "1px solid #eee",
    },
    button: {
      backgroundColor: "#ff4d4d",
      color: "white",
      border: "none",
      borderRadius: "4px",
      padding: "4px 8px",
      cursor: "pointer",
    },
    addButton: {
      marginTop: "22px",
      backgroundColor: "#7b7b7bff",
      color: "white",
      border: "none",
      borderRadius: "4px",
      padding: "8px 16px",
      cursor: "pointer",
    }
  };

  return (
    <>
      <div>Todo List</div>
      <ul style={styles.ul}>
        {items.map((item, index) => ( // Map over items to create list
          <li key={index} style={styles.li}>
            {item}
            <button style={styles.button} onClick={() => removeItem(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Add a new item"
      />
      <button style={styles.addButton} onClick={addItem}>
        Add Item
      </button>
    </>
  )
}

























