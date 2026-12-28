import { useState } from 'react'
import { Plus } from './Icons.jsx'

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const open = openIndex === index
        return (
          <div key={item.day} className={`accordion__item ${open ? 'is-open' : ''}`}>
            <button
              type="button"
              className="accordion__trigger"
              onClick={() => setOpenIndex(open ? -1 : index)}
              aria-expanded={open}
            >
              <span className="accordion__day">Day {item.day}</span>
              <span className="accordion__title">{item.title}</span>
              <span className="accordion__icon">
                <Plus size={18} />
              </span>
            </button>
            <div className="accordion__panel">
              <div>
                <p>{item.text}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
