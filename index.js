// Импорты
const chalk = require('chalk');

// Основные функции-заглушки
function generatePassword(length, options) {
    const digits = '0123456789';
    const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
    const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const specialChars = '!@#$%^&*()_+[]{}|;:,.<>?';

    let allChars = '';
    if (options.includeDigits) allChars += digits;
    if (options.includeLowerCase) allChars += lowerCase;
    if (options.includeUpperCase) allChars += upperCase;
    if (options.includeSpecialChars) allChars += specialChars;

    if (allChars.length === 0) {
        throw new Error('Необходимо выбрать хотя бы один тип символов.');
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    return password;
}

// Точка входа
function main() {
    console.log(chalk.blue('Добро пожаловать в Генератор Паролей!'));

    try {
        const password = generatePassword(12, {
            includeDigits: true,
            includeLowerCase: true,
            includeUpperCase: true,
            includeSpecialChars: true,
        });
        console.log(chalk.green(`Сгенерированный пароль: ${password}`));
    } catch (error) {
        console.error(chalk.red(`Ошибка: ${error.message}`));
    }
}

main();