import React, { createContext, useContext, useMemo, useState } from 'react';

interface ToastMessage {
    id: string;
    type: 'success' | 'error' | 'info';
    text: string;
}

interface ToastContextValue {
    notifySuccess: (text: string) => void;
    notifyError: (text: string) => void;
    notifyInfo: (text: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within ToastProvider');
    }
    return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [messages, setMessages] = useState<ToastMessage[]>([]);

    const addMessage = (type: ToastMessage['type'], text: string) => {
        const id = `${Date.now()}-${Math.random()}`;
        setMessages((current) => [...current, { id, type, text }]);
        window.setTimeout(() => {
            setMessages((current) => current.filter((message) => message.id !== id));
        }, 4000);
    };

    const value = useMemo(
        () => ({
            notifySuccess: (text: string) => addMessage('success', text),
            notifyError: (text: string) => addMessage('error', text),
            notifyInfo: (text: string) => addMessage('info', text),
        }),
        []
    );

    return (
        <ToastContext.Provider value={value}>
            {children}
            <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`max-w-xs rounded-xl border p-4 shadow-lg transition-all ${message.type === 'success'
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : message.type === 'error'
                                    ? 'border-rose-200 bg-rose-50 text-rose-900'
                                    : 'border-slate-200 bg-slate-50 text-slate-900'
                            }`}
                    >
                        <p className="text-sm font-medium">{message.text}</p>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
