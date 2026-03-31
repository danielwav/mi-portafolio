'use client';

import { useState } from 'react';

export function ContactForm() {
    const [status, setStatus] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        try {
            const response = await fetch('https://formspree.io/f/xqaobdrb', {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json',
                },
            });

            if (response.ok) {
                setStatus('SUCCESS');
                form.reset();
            } else {
                setStatus('ERROR');
            }
        } catch (error) {
            setStatus('ERROR');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
            <div className="mb-6">
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-foreground">
                    Nombre
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
            </div>

            <div className="mb-6">
                <label htmlFor="email" className="block mb-2 text-sm font-medium text-foreground">
                    Correo Electrónico
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                />
            </div>

            <div className="mb-6">
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-foreground">
                    Mensaje
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                ></textarea>
            </div>

            {status === 'SUCCESS' ? (
                <p className="text-center text-green-500 font-semibold">¡Gracias! Tu mensaje ha sido enviado.</p>
            ) : (
                <button
                    type="submit"
                    className="w-full rounded-lg border-2 border-accent bg-transparent px-6 py-3 font-semibold text-accent shadow-md transition-all hover:bg-accent hover:text-white hover:shadow-xl hover:scale-105"
                >
                    <span className="flex items-center justify-center gap-2">
                        Enviar Mensaje
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </span>
                </button>
            )}

            {status === 'ERROR' && (
                <p className="text-center text-red-500 font-semibold mt-4">Oops! Hubo un error. Inténtalo de nuevo.</p>
            )}
        </form>
    );
}