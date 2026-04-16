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
