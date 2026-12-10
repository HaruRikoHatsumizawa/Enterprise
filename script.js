const COMPANY_WHATSAPP = '5519981265765';
const COMPANY_EMAIL = 'nical.projetos@gmail.com';

const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const count = document.getElementById('count');

const modalSend = document.getElementById('modal-send');
const sumName = document.getElementById('sum-name');
const sumEmail = document.getElementById('sum-email');
const sumMessage = document.getElementById('sum-message');
const btnWhatsapp = document.getElementById('btn-whatsapp');
const btnEmail = document.getElementById('btn-email');

const rules = {
    name: (value) => {
        if (value.length < 2) return 'Please enter your name (at least 2 characters).';
        return '';
    },
    email: (value) => {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value === '') return 'Please enter your email.';
        if (!pattern.test(value)) return 'Please enter a valid email, like name@company.com.';
        return '';
    },
    message: (value) => {
        if (value.length < 10) return 'Please write at least 10 characters.';
        return '';
    }
};

function validateField(input) {
    const error = rules[input.id](input.value.trim());
    const feedback = input.parentElement.querySelector('.invalid-feedback');

    feedback.textContent = error;
    input.classList.toggle('is-invalid', error !== '');
    input.classList.toggle('is-valid', error === '');

    return error === '';
}

[nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid') || input.classList.contains('is-valid')) {
            validateField(input);
        }
    });
});

messageInput.addEventListener('input', () => {
    count.textContent = messageInput.value.length;
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const results = [nameInput, emailInput, messageInput].map(validateField);

    if (!results.every(Boolean)) {
        form.querySelector('.is-invalid').focus();
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    sumName.textContent = name;
    sumEmail.textContent = email;
    sumMessage.textContent = message;

    const text = `Hello, my name is ${name} (${email}).\n\n${message}`;

    btnWhatsapp.href = `https://wa.me/${COMPANY_WHATSAPP}?text=${encodeURIComponent(text)}`;

    const subject = `Contact from ${name} (website)`;
    btnEmail.href = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;

    bootstrap.Modal.getOrCreateInstance(modalSend).show();
});

const services = {
    industrial: {
        title: 'Industrial',
        icon: 'bi-building-gear',
        points: [
            'Multidisciplinary experience of our team members and partners',
            'Safety and productivity in every activity',
            'Peace of mind: your facilities are in good hands'
        ]
    },
    operational: {
        title: 'Operational',
        icon: 'bi-graph-up-arrow',
        points: [
            'Established methodologies: Lean Manufacturing, TPM, Six Sigma...',
            'Consulting or complete projects',
            'From the case study to the implementation of the solution'
        ]
    },
    automation: {
        title: 'Automation',
        icon: 'bi-cpu',
        points: [
            'Complete solutions, beyond computational logic',
            'Structured solutions for the whole system',
            'From field repeater devices to automation server racks'
        ]
    },
    energy: {
        title: 'Energy',
        icon: 'bi-lightning-charge',
        points: [
            'Solutions that maximize energy efficiency',
            'Lower energy costs',
            'Lower CO² emissions'
        ]
    }
};

const modalService = document.getElementById('modal-service');
const modalServiceTitle = document.getElementById('modal-service-title');
const modalServiceIcon = document.getElementById('modal-service-icon');
const modalServiceList = document.getElementById('modal-service-list');
const modalServiceContact = document.getElementById('modal-service-contact');

function openService(key) {
    const service = services[key];

    modalServiceTitle.textContent = service.title;
    modalServiceIcon.className = `bi ${service.icon} icon`;

    modalServiceList.textContent = '';
    service.points.forEach((point) => {
        const item = document.createElement('li');

        const check = document.createElement('i');
        check.className = 'bi bi-check2-circle';

        const text = document.createElement('span');
        text.textContent = point;

        item.append(check, text);
        modalServiceList.append(item);
    });

    bootstrap.Modal.getOrCreateInstance(modalService).show();
}

document.querySelectorAll('[data-service]').forEach((button) => {
    button.addEventListener('click', () => openService(button.dataset.service));
});

modalServiceContact.addEventListener('click', (event) => {
    event.preventDefault();

    modalService.addEventListener('hidden.bs.modal', () => {
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }, { once: true });

    bootstrap.Modal.getOrCreateInstance(modalService).hide();
});
