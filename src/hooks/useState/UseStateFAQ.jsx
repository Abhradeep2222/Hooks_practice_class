// How do you conditionally render content (like an FAQ) using useState using array of objects at a once at a time

import { useState } from 'react'



export default function UseStateFAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    { question: "What is your HomeTown?", answer: "My hometown is Bishnupur." },
    { question: "What is your Title?", answer: "My title is Bhattacharyya." },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    //using button click
    <>
      <div style={{ marginBottom: '20px', fontSize: '24px', fontWeight: 'bold' }}>FAQ</div>
      {faqs.map((faq, index) => (
        <div key={index}>
          <h2 >{faq.question}</h2>
          <button onClick={() => toggleFAQ(index)}>show Answer</button>
          {activeIndex === index && <p>{faq.answer}</p>}
        </div>
      ))}
    </>
  )
}






















