import { ContactForm } from './contact-form';

export function ContactSection() {
    return (
        <section id="contact" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Contacto
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        ¿Tienes un proyecto en mente o simplemente quieres saludar? ¡Me encantaría saber de ti! Envíame un mensaje y te responderé lo antes posible.
                    </p>
                </div>

                <ContactForm />
            </div>
        </section>
    );
}