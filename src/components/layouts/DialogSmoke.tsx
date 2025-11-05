// src/components/smoke-test/DialogSmoke.tsx
import { useState } from "react";
import { Dialog } from "@headlessui/react";

export function DialogSmoke() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-6">
      <button className="px-3 py-2 rounded bg-sky-600 text-white" onClick={() => setOpen(true)}>
        Abrir dialog
      </button>

      <Dialog open={open} onClose={setOpen} className="relative z-50">
        <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
        <div className="fixed inset-0 grid place-items-center p-4">
          <Dialog.Panel className="bg-white rounded-lg p-6 shadow-xl">
            <Dialog.Title className="text-lg font-medium">Teste</Dialog.Title>
            <p className="mt-2 text-gray-600">Headless UI + React 19 OK.</p>
            <div className="mt-4 text-right">
              <button className="px-3 py-2 rounded bg-gray-100" onClick={() => setOpen(false)}>
                Fechar
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
}
