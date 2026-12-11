import { useState } from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import Footer from '../../components/layout/Footer.jsx';
import './Contacts.css';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '');
const SEND_ERROR = 'We couldn’t send your message. Please try again.';

function Contacts() {
    const [status, setStatus] = useState(null);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm({ defaultValues: { name: '', email: '', subject: '', message: '' } });

    async function sendMessage(values) {
        setStatus(null);
        try {
            const { data } = await axios.post(`${API_URL}/submit`, values);
            if (data?.success === true) {
                reset();
                setStatus({ type: 'success', message: 'Your message was sent.' });
                return;
            }
        } catch (error) {
            const message = error.response?.status === 400 ? error.response.data?.message : SEND_ERROR;
            setStatus({ type: 'error', message: message || SEND_ERROR });
            return;
        }
        setStatus({ type: 'error', message: SEND_ERROR });
    }

    return (
        <div className="contact_form">
            <form onSubmit={handleSubmit(sendMessage, () => setStatus(null))} id="contactForm" noValidate>
                <h1>SEND US A MESSAGE</h1>
                <input
                    type="text"
                    placeholder="Name"
                    aria-label="Name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    required
                    readOnly={isSubmitting}
                    {...register('name', {
                        validate: (name) => name.trim().length >= 2 || 'Enter at least 2 characters for your name.',
                    })}
                />
                {errors.name && <p id="name-error" className="contact-error">{errors.name.message}</p>}

                <input
                    type="email"
                    placeholder="Enter your E-Mail"
                    aria-label="Email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    readOnly={isSubmitting}
                    {...register('email', {
                        validate: (email) => !email.trim() || /^[^\s@]+@[^\s@]+$/.test(email.trim()) || 'Enter a valid email address.',
                    })}
                />
                {errors.email && <p id="email-error" className="contact-error">{errors.email.message}</p>}

                <input
                    type="text"
                    placeholder="Subject"
                    aria-label="Subject"
                    readOnly={isSubmitting}
                    {...register('subject')}
                />
                <textarea
                    id="message"
                    placeholder="Message"
                    aria-label="Message"
                    rows={10}
                    cols={20}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    required
                    readOnly={isSubmitting}
                    {...register('message', {
                        validate: (message) => message.trim().length >= 5 || 'Enter at least 5 characters for your message.',
                    })}
                />
                {errors.message && <p id="message-error" className="contact-error">{errors.message.message}</p>}

                <div className="btn">
                    <button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : 'Submit'}</button>
                </div>
                <p className={`contact-status${status?.type === 'error' ? ' contact-error' : ''}`} role="status">
                    {status?.message}
                </p>
            </form>
            <Footer />
        </div>
    );
}

export default Contacts;
