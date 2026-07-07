import { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("#FFFFFF");

  const handleColorChange = (event) => {
    setColor(event.target.value);
    localStorage.setItem("color", color);
  }

  return(
    <div className="color-picker-container">
      <h1>Color Picker</h1>
      <div className="color-picker-display" style={{backgroundColor: color}}>
        <p>Selected color: {color}</p>
      </div>
      <label>Select color:</label>
      <input value={color} type="color" onChange={handleColorChange}/>
    </div>
  );
}

export default ColorPicker;