function Modal({
  isOpen,
  title,
  description,
  children,
  onClose,
  onSubmit,
  submitLabel = 'Enregistrer',
}) {
  if (!isOpen) {
    return null
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box glass-panel max-w-2xl rounded-[28px] border border-slate-200 bg-white p-0 shadow-2xl">
        <div className="border-b border-slate-200 px-6 py-5">
          <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
          {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
        </div>

        <form onSubmit={onSubmit}>
          <div className="px-6 py-5">{children}</div>
          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 px-6 py-5 sm:flex-row sm:justify-end">
            <button type="button" className="btn btn-ghost rounded-2xl text-slate-700" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="btn btn-primary rounded-2xl text-white">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
      <button className="modal-backdrop bg-slate-950/30" onClick={onClose}>
        close
      </button>
    </dialog>
  )
}

export default Modal
