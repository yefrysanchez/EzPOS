import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";

type PaymentDialogProps = {
    title: string;
    onClose: () => void;
    children: ReactNode;
};

const PaymentDialog = ({ title, onClose, children }: PaymentDialogProps) => {
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef(onClose);
    closeRef.current = onClose;

    useEffect(() => {
        const previousFocus = document.activeElement as HTMLElement | null;
        const dialog = dialogRef.current;
        dialog?.querySelector<HTMLButtonElement>("button")?.focus();
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeRef.current();
            }
            if (event.key !== "Tab" || !dialog) return;
            const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
            if (!buttons.length) return;
            const first = buttons[0];
            const last = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            if (previousFocus?.isConnected) previousFocus.focus();
        };
    }, []);

    return createPortal(
        <div className="fixed inset-0 z-[70] flex overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
            <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="payment-dialog-title" className="relative m-auto w-full max-w-md shrink-0 rounded-2xl bg-white p-5 text-center text-black shadow-2xl sm:p-8">
                <button type="button" onClick={onClose} aria-label="Close payment dialog" className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl text-3xl text-gray transition hover:bg-lightGray/10">
                    <IoClose />
                </button>
                <p className="mb-2 pr-9 text-xs font-bold uppercase tracking-[0.18em] text-violet-700">Payment simulation</p>
                <h2 id="payment-dialog-title" className="px-8 text-2xl font-bold tracking-tight">{title}</h2>
                {children}
            </div>
        </div>,
        document.body,
    );
};

export default PaymentDialog;