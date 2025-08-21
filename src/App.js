import { useState } from "react";

export default function App() {
  const sections = {
    "Morning (pick 1 per day)": [
      "5–10 min walk outside",
      "Open curtains / get sunlight",
      "Make my bed",
    ],
    "Daytime (pick 1 per day)": [
      "Read/watch something short (1 page / 5 min video)",
      "Journal one sentence: 'Today I feel ___ because ___.'",
      "Play music that matches my mood",
    ],
    "Evening (pick 1 per day)": [
      "2 minutes mindful breathing",
      "Phone aside 20 mins before bed",
      "Write down 1 thing that didn’t suck today",
    ],
    "Connection (aim for 2–3 this week)": [
      "Text/call a friend",
      "Share a small thing (meme/song/thought)",
      "Meet up (coffee/walk/game)",
    ],
  };

  const [checked, setChecked] = useState({});

  const toggleCheck = (section, item) => {
    const key = `${section}-${item}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f0fdf4', padding: '1rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>🌱 1-Week Gentle Routine Checklist</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {Object.entries(sections).map(([section, items]) => (
          <div key={section} style={{ background: 'white', borderRadius: '1rem', padding: '1rem', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{section}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {items.map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <input
                    type="checkbox"
                    checked={checked[`${section}-${item}`] || false}
                    onChange={() => toggleCheck(section, item)}
                    style={{ marginRight: '0.5rem', width: '1.2rem', height: '1.2rem' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}