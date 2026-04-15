// Импорт пакета chalk с использованием ES6
const chalk = require('chalk');

// Импорт модуля readline для работы с пользовательским вводом
const readline = require('readline');

// Проверка доступных методов
console.log(chalk.blue('Тестовый вывод для проверки пакета chalk.'));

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

// Функция для взаимодействия с пользователем
function askUserInput(question) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            rl.close();
            resolve(answer);
        });
    });
}

// Точка входа
async function main() {
    console.log(chalk.blue('Добро пожаловать в Генератор Паролей!'));

    try {
        const length = parseInt(await askUserInput('Введите длину пароля (6-32): '), 10);
        if (isNaN(length) || length < 6 || length > 32) {
            throw new Error('Длина пароля должна быть числом от 6 до 32.');
        }

        const includeDigits = (await askUserInput('Включить цифры? (y/n): ')).toLowerCase() === 'y';
        const includeLowerCase = (await askUserInput('Включить строчные буквы? (y/n): ')).toLowerCase() === 'y';
        const includeUpperCase = (await askUserInput('Включить заглавные буквы? (y/n): ')).toLowerCase() === 'y';
        const includeSpecialChars = (await askUserInput('Включить спецсимволы? (y/n): ')).toLowerCase() === 'y';

        const password = generatePassword(length, {
            includeDigits,
            includeLowerCase,
            includeUpperCase,
            includeSpecialChars,
        });

        console.log(chalk.green(`Сгенерированный пароль: ${password}`));
    } catch (error) {
        console.error(chalk.red(`Ошибка: ${error.message}`));
    }
}

main();