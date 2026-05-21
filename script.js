const loremParagraphs = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
    "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.",
    "Ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut quid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
    "Vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
    "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.",
    "Omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae itaque earum rerum hic tenetur a sapiente delectus.",
    "Ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.",
    "Et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt neque porro quisquam est.",
    "Qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem ut enim ad minima veniam, quis nostrum exercitationem."
];

const emailNames = ["alex", "maria", "carlos", "laura", "juan", "sara", "pedro", "ana", "luis", "sofia", "diego", "elena", "manuel", "clara", "javier", "rosa", "andres", "marta", "miguel", "isabel", "rafael", "angela", "victor", "camila", "daniel", "lucia", "antonio", "paula", "ricardo", "marcela", "sergio", "natalia", "francisco", "valentina", "jorge", "susana", "adrian", "marina", "pablo", "gloria", "roberto", "josefina", "enrique", "beatriz", "alberto", "teresa", "ramon", "doris", "guillermo", "veronica"];

const pwdLowercase = "abcdefghijklmnopqrstuvwxyz";
const pwdUppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const pwdNumbers = "0123456789";
const pwdSymbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

// DOM References
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const paragraphsSelect = document.getElementById('paragraphs');
const output = document.getElementById('output');
const charCounter = document.getElementById('charCounter');

const generateEmailBtn = document.getElementById('generateEmailBtn');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailCountSelect = document.getElementById('emailCount');
const emailDomainSelect = document.getElementById('emailDomain');
const emailOutput = document.getElementById('emailOutput');
const emailCounter = document.getElementById('emailCounter');

const generatePasswordBtn = document.getElementById('generatePasswordBtn');
const copyPasswordBtn = document.getElementById('copyPasswordBtn');
const passwordLengthSelect = document.getElementById('passwordLength');
const pwdUppercaseCheckbox = document.getElementById('pwdUppercase');
const pwdNumbersCheckbox = document.getElementById('pwdNumbers');
const pwdSymbolsCheckbox = document.getElementById('pwdSymbols');
const passwordOutput = document.getElementById('passwordOutput');

const modal = document.getElementById('modal');
const modalMessage = document.getElementById('modalMessage');

// Utilities
function updateCounter(textarea, counterElement) {
    const count = textarea.value.length;
    counterElement.textContent = count + ' caracteres';
}

function showModal(message) {
    modalMessage.textContent = message;
    modal.classList.add('show');
    setTimeout(() => {
        modal.classList.remove('show');
    }, 1500);
}

function copyToClipboard(text, message = '¡Copiado!') {
    navigator.clipboard.writeText(text).then(() => {
        showModal(message);
    }).catch(() => {
        showModal('Error al copiar');
    });
}

function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomChar(str) {
    return str.charAt(Math.floor(Math.random() * str.length));
}

// Lorem Ipsum Widget
generateBtn.addEventListener('click', () => {
    const count = parseInt(paragraphsSelect.value);
    const selected = loremParagraphs.slice(0, count);
    output.value = selected.join('\n\n');
    updateCounter(output, charCounter);
});

output.addEventListener('input', () => {
    updateCounter(output, charCounter);
});

copyBtn.addEventListener('click', () => {
    if (output.value.trim() === '') {
        showModal('Primero genera un texto');
        return;
    }
    copyToClipboard(output.value);
});

// Email Widget
function generateEmails() {
    const count = parseInt(emailCountSelect.value);
    const domain = emailDomainSelect.value;
    const emails = [];

    for (let i = 0; i < count; i++) {
        const randomName = emailNames[getRandomNumber(0, emailNames.length - 1)];
        const randomNum = getRandomNumber(1000, 9999);
        emails.push(`${randomName}${randomNum}@${domain}`);
    }

    return emails;
}

generateEmailBtn.addEventListener('click', () => {
    const emails = generateEmails();
    emailOutput.value = emails.join('\n');
    updateCounter(emailOutput, emailCounter);
});

copyEmailBtn.addEventListener('click', () => {
    if (emailOutput.value.trim() === '') {
        showModal('Primero genera emails');
        return;
    }
    copyToClipboard(emailOutput.value);
});

// Password Widget
function generatePassword() {
    const length = parseInt(passwordLengthSelect.value);
    let charset = pwdLowercase;

    if (pwdUppercaseCheckbox.checked) charset += pwdUppercase;
    if (pwdNumbersCheckbox.checked) charset += pwdNumbers;
    if (pwdSymbolsCheckbox.checked) charset += pwdSymbols;

    let password = '';
    for (let i = 0; i < length; i++) {
        password += getRandomChar(charset);
    }

    return password;
}

generatePasswordBtn.addEventListener('click', () => {
    const password = generatePassword();
    passwordOutput.value = password;
});

copyPasswordBtn.addEventListener('click', () => {
    if (passwordOutput.value.trim() === '') {
        showModal('Primero genera una contraseña');
        return;
    }
    copyToClipboard(passwordOutput.value);
});

// Modal close on background click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('show');
    }
});
