function convertirTemperatura() {
    // 1. Obtener el valor del input y convertirlo a un número
    const celsiusInput = document.getElementById('celsiusInput');
    const celsius = parseFloat(celsiusInput.value);

    // 2. Obtener los elementos donde se mostrarán los resultados
    const resultadoFahrenheit = document.getElementById('resultadoFahrenheit');
    const resultadoKelvin = document.getElementById('resultadoKelvin');

    // 3. Validar si la entrada es un número válido
    if (isNaN(celsius)) {
        resultadoFahrenheit.textContent = 'Error: Por favor, ingresa un número válido.';
        resultadoKelvin.textContent = ''; // Limpiar el otro campo de resultado
        return; // Detener la ejecución de la función
    }

    // 4. Realizar las conversiones
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // 5. Mostrar los resultados en el DOM
    resultadoFahrenheit.textContent = `Grados Fahrenheit: ${fahrenheit}`;
    resultadoKelvin.textContent = `Grados Kelvin: ${kelvin}`;
}