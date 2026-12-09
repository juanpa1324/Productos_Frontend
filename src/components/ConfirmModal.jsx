import { Dialog, DialogBackdrop, DialogPanel, DialogTitle, Description } from "@headlessui/react";
import { IoWarningOutline } from "react-icons/io5";

export default function ConfirmModal({ open, onCancel, onConfirm, title, text, btnCancel = "Cancelar", btnAccept = "Confirmar" }) {
  return (
    <Dialog open={open} onClose={onCancel} className="relative z-50">
      <DialogBackdrop className="fixed inset-0 bg-black/50" />
      <div className="fixed inset-0 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel className="w-full max-w-sm rounded-lg bg-white p-5 text-zinc-900 shadow-xl">
            <div className="flex items-start gap-3">
              <IoWarningOutline aria-hidden="true" className="shrink-0 rounded-full bg-yellow-100 p-2 text-yellow-800" size={40} />
              <div>
                <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
                <Description className="mt-1 text-sm text-zinc-600">{text}</Description>
              </div>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" data-autofocus onClick={onCancel}
                className="rounded bg-red-700 px-4 py-2 text-white hover:bg-red-600">{btnCancel}</button>
              <button type="button" onClick={onConfirm}
                className="rounded bg-green-700 px-4 py-2 text-white hover:bg-green-600">{btnAccept}</button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
