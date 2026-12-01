console.log("ping indexHTML.js")

let toastTimeout;
        let pergaminoAbierto = true;

        function inicializarPergamino() {
            const cuerpo = document.getElementById('pergamino-cuerpo');
            const contenido = document.getElementById('pergamino-contenido');
            if (!cuerpo || !contenido) return;

            cuerpo.style.height = contenido.offsetHeight + 'px';
            cuerpo.style.opacity = '1';
            pergaminoAbierto = true;
        }

        function togglePergamino() {
            const cuerpo = document.getElementById('pergamino-cuerpo');
            const contenido = document.getElementById('pergamino-contenido');
            const textoBtn = document.getElementById('texto-pergamino-btn');
            const iconoBtn = document.getElementById('icono-pergamino-btn');

            if (!cuerpo || !contenido) return;

            if (pergaminoAbierto) {
                cuerpo.style.height = cuerpo.scrollHeight + 'px';
                requestAnimationFrame(() => {
                    cuerpo.style.height = '0px';
                    cuerpo.style.opacity = '0.25';
                });

                textoBtn.textContent = 'Desplegar pergamino';
                iconoBtn.classList.add('enrollado-icono');
                pergaminoAbierto = false;
            } else {
                const alturaDestino = contenido.offsetHeight;
                cuerpo.style.height = alturaDestino + 'px';
                cuerpo.style.opacity = '1';

                textoBtn.textContent = 'Enrollar pergamino';
                iconoBtn.classList.remove('enrollado-icono');
                pergaminoAbierto = true;

                const alTerminar = (e) => {
                    if (e.propertyName === 'height' && pergaminoAbierto) {
                        cuerpo.style.height = 'auto';
                        cuerpo.removeEventListener('transitionend', alTerminar);
                    }
                };
                cuerpo.addEventListener('transitionend', alTerminar);
            }
        }

        window.addEventListener('resize', () => {
            const cuerpo = document.getElementById('pergamino-cuerpo');
            const contenido = document.getElementById('pergamino-contenido');
            if (!cuerpo || !contenido) return;

            if (pergaminoAbierto && cuerpo.style.height !== 'auto') {
                cuerpo.style.height = contenido.offsetHeight + 'px';
            }
        });

        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(inicializarPergamino, 80);
        });

        function copyToClipboard(text, message) {
            const tempInput = document.createElement('textarea');
            tempInput.value = text;
            tempInput.style.position = 'fixed';
            tempInput.style.opacity = '0';
            document.body.appendChild(tempInput);
            tempInput.select();
            
            try {
                document.execCommand('copy');
                showToast(message);
            } catch (err) {
                showToast('No se pudo copiar automáticamente');
            } finally {
                document.body.removeChild(tempInput);
            }
        }

        function showToast(message) {
            const toast = document.getElementById('toast-notification');
            const toastMsg = document.getElementById('toast-message');
            
            toastMsg.textContent = message;
            toast.classList.remove('translate-y-24', 'opacity-0');
            toast.classList.add('translate-y-0', 'opacity-100');

            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                toast.classList.remove('translate-y-0', 'opacity-100');
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 2800);
        }

        function sendInquiry(channel) {
            const nameInput = document.getElementById('visitor-name');
            const areaSelect = document.getElementById('interest-area');
            const messageInput = document.getElementById('visitor-message');
            const errorMsg = document.getElementById('form-error');

            const name = nameInput.value.trim();
            const area = areaSelect.value;
            const customMsg = messageInput.value.trim();

            if (!name) {
                errorMsg.classList.remove('hidden');
                nameInput.focus();
                return;
            }
            errorMsg.classList.add('hidden');

            let fullText = `Hola Faro Holístico, mi nombre es ${name}. Me gustaría consultar sobre: ${area}.`;
            if (customMsg) {
                fullText += `\n\nConsulta: ${customMsg}`;
            }

            if (channel === 'whatsapp') {
                const encodedText = encodeURIComponent(fullText);
                window.open(`https://wa.me/5491166790489?text=${encodedText}`, '_blank', 'noopener,noreferrer');
            } else if (channel === 'email') {
                const subject = encodeURIComponent(`Consulta sobre ${area} - ${name}`);
                const body = encodeURIComponent(fullText);
                window.location.href = `mailto:faro.sanacion@gmail.com?subject=${subject}&body=${body}`;
            }
        }
    