# OmniConvert Project Code

## index.html
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <title>OmniConvert | Imperial & Metric Converter</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## src/main.jsx
```javascript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

## src/App.jsx
```javascript
import React from 'react';
import UnitConverter from './components/UnitConverter';

function App() {
  return (
    <div className="App">
      <UnitConverter />
    </div>
  );
}

export default App;
```

## src/index.css
```css
:root {
  font-family: 'Inter', system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #0c0c1e;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  --primary: #6366f1;
  --primary-glow: rgba(99, 102, 241, 0.5);
  --secondary: #a855f7;
  --bg-gradient: linear-gradient(135deg, #0c0c1e 0%, #1a1a3a 100%);
  --glass: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.1);
  --text-muted: rgba(255, 255, 255, 0.6);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
  background: var(--bg-gradient);
  overflow-x: hidden;
}

#root {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
  display: flex;
  justify-content: center;
}

.converter-card {
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  padding: 3rem;
  width: 100%;
  max-width: 500px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.converter-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.6), 0 0 20px var(--primary-glow);
}

h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  background: linear-gradient(to right, #fff, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
}

p.subtitle {
  color: var(--text-muted);
  text-align: center;
  margin-bottom: 2.5rem;
  font-size: 1rem;
}

.input-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.unit-section {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 500;
  font-size: 0.9rem;
  color: var(--text-muted);
}

input, select {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 1rem;
  color: white;
  font-size: 1.1rem;
  font-family: inherit;
  transition: all 0.2s ease;
}

input:focus, select:focus {
  outline: none;
  border-color: var(--primary);
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.3);
}

.swap-button {
  align-self: center;
  background: var(--primary);
  border: none;
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
}

.swap-button:hover {
  transform: scale(1.1) rotate(180deg);
  background: var(--secondary);
}

.category-tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2rem;
  background: rgba(255, 255, 255, 0.03);
  padding: 0.4rem;
  border-radius: 16px;
}

.category-tab {
  flex: 1;
  padding: 0.8rem;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-family: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.category-tab.active {
  background: var(--glass);
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

@media (max-width: 640px) {
  .converter-card {
    padding: 2rem;
  }
  
  h1 {
    font-size: 1.8rem;
  }
}
```

## src/components/UnitConverter.jsx
```javascript
import React, { useState, useEffect } from 'react';

const categories = {
  length: {
    label: 'Length',
    units: [
      { name: 'Kilometers', code: 'km', factor: 1 },
      { name: 'Miles', code: 'mi', factor: 0.621371 },
      { name: 'Meters', code: 'm', factor: 1000 },
      { name: 'Feet', code: 'ft', factor: 3280.84 },
    ]
  },
  mass: {
    label: 'Mass',
    units: [
      { name: 'Kilograms', code: 'kg', factor: 1 },
      { name: 'Pounds', code: 'lb', factor: 2.20462 },
      { name: 'Grams', code: 'g', factor: 1000 },
      { name: 'Ounces', code: 'oz', factor: 35.274 },
    ]
  },
  temperature: {
    label: 'Temperature',
    units: [
      { name: 'Celsius', code: 'C' },
      { name: 'Fahrenheit', code: 'F' },
    ]
  }
};

const UnitConverter = () => {
  const [activeCategory, setActiveCategory] = useState('length');
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [unit1, setUnit1] = useState(categories.length.units[0]);
  const [unit2, setUnit2] = useState(categories.length.units[1]);

  useEffect(() => {
    const categoryUnits = categories[activeCategory].units;
    setUnit1(categoryUnits[0]);
    setUnit2(categoryUnits[1]);
    setVal1('');
    setVal2('');
  }, [activeCategory]);

  const convert = (value, fromUnit, toUnit, isVal1ToVal2 = true) => {
    if (value === '' || isNaN(value)) return '';
    
    let result;
    if (activeCategory === 'temperature') {
      if (fromUnit.code === 'C' && toUnit.code === 'F') {
        result = (parseFloat(value) * 9) / 5 + 32;
      } else if (fromUnit.code === 'F' && toUnit.code === 'C') {
        result = ((parseFloat(value) - 32) * 5) / 9;
      } else {
        result = parseFloat(value);
      }
    } else {
      // Normalize to base (km or kg)
      const baseValue = parseFloat(value) / fromUnit.factor;
      result = baseValue * toUnit.factor;
    }

    return parseFloat(result.toFixed(4)).toString();
  };

  const handleVal1Change = (e) => {
    const v = e.target.value;
    setVal1(v);
    setVal2(convert(v, unit1, unit2, true));
  };

  const handleVal2Change = (e) => {
    const v = e.target.value;
    setVal2(v);
    setVal1(convert(v, unit2, unit1, false));
  };

  const handleUnit1Change = (e) => {
    const newUnit = categories[activeCategory].units.find(u => u.code === e.target.value);
    setUnit1(newUnit);
    setVal2(convert(val1, newUnit, unit2, true));
  };

  const handleUnit2Change = (e) => {
    const newUnit = categories[activeCategory].units.find(u => u.code === e.target.value);
    setUnit2(newUnit);
    setVal1(convert(val2, newUnit, unit1, false));
  };

  const swapUnits = () => {
    const tempUnit = unit1;
    const tempVal = val1;
    setUnit1(unit2);
    setUnit2(tempUnit);
    setVal1(val2);
    setVal2(tempVal);
  };

  return (
    <div className="converter-card">
      <h1>OmniConvert</h1>
      <p className="subtitle">Instant Imperial to Metric Conversion</p>

      <div className="category-tabs">
        {Object.keys(categories).map(cat => (
          <button
            key={cat}
            className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {categories[cat].label}
          </button>
        ))}
      </div>

      <div className="input-container">
        <div className="unit-section">
          <div className="label-row">
            <span>From</span>
            <select value={unit1.code} onChange={handleUnit1Change}>
              {categories[activeCategory].units.map(u => (
                <option key={u.code} value={u.code}>{u.name}</option>
              ))}
            </select>
          </div>
          <input
            type="number"
            placeholder="0.00"
            value={val1}
            onChange={handleVal1Change}
          />
        </div>

        <button className="swap-button" onClick={swapUnits} title="Swap Units">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8v12M17 20l-4-4M17 20l4-4" />
          </svg>
        </button>

        <div className="unit-section">
          <div className="label-row">
            <span>To</span>
            <select value={unit2.code} onChange={handleUnit2Change}>
              {categories[activeCategory].units.map(u => (
                <option key={u.code} value={u.code}>{u.name}</option>
              ))}
            </select>
          </div>
          <input
            type="number"
            placeholder="0.00"
            value={val2}
            onChange={handleVal2Change}
          />
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
```

## package.json
```json
{
  "name": "metric",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.2.4",
    "react-dom": "^19.2.4"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.4",
    "@types/react": "^19.2.14",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.1",
    "eslint": "^9.39.4",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.5.2",
    "globals": "^17.4.0",
    "vite": "^8.0.4"
  }
}
```
