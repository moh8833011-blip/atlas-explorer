import { useToast } from '../context/ToastContext.jsx'
import { Check } from './Icons.jsx'

export default function Toasts() {
  const { toasts, dismiss } = useToast()

  if (!toasts.length) return null

  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <button key={toast.id} type="button" className="toast" onClick={() => dismiss(toast.id)}>
          <Check size={16} />
          <span>{toast.message}</span>
        </button>
      ))}
    </div>
  )
}
