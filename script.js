/**
 * Conversor de Temperaturas
 * JavaScript Vanilla (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM
    const tempInput = document.getElementById('temperature-input');
    const fromUnit = document.getElementById('from-unit');
    const toUnit = document.getElementById('to-unit');
    const swapBtn = document.getElementById('swap-btn');
    const clearBtn = document.getElementById('clear-btn');
    const inputGroup = tempInput.closest('.input-group');
    
    const resultCard = document.getElementById('result-card');
    const resultValue = document.getElementById('result-value');
    const resultUnit = document.getElementById('result-unit');
    const resultFormula = document.getElementById('result-formula');
    const statusBadge = document.getElementById('status-badge');
    const statusIcon = document.getElementById('status-icon');
    const statusText = document.getElementById('status-text');

    /**
     * Módulo de Fórmulas y Cálculos
     */
    const convertTemperature = (value, from, to) => {
        if (from === to) {
            return {
                val: value,
                formula: 'Misma unidad seleccionada'
            };
        }

        let celsius;

        // 1. Convertir la entrada a Celsius primero
        switch (from) {
            case 'C':
                celsius = value;
                break;
            case 'F':
                celsius = (value - 32) * (5 / 9);
                break;
            case 'K':
                celsius = value - 273.15;
                break;
        }

        // 2. Convertir de Celsius a la unidad final y definir texto de la fórmula
        let finalValue;
        let formulaText = '';
        switch (`${from}->${to}`) {
            case 'C->F':
                finalValue = (value * 9 / 5) + 32;
                formulaText = `(${value} °C × 9/5) + 32`;
                break;
            case 'C->K':
                finalValue = value + 273.15;
                formulaText = `${value} °C + 273.15`;
                break;
            case 'F->C':
                finalValue = (value - 32) * (5 / 9);
                formulaText = `(${value} °F − 32) × 5/9`;
                break;
            case 'F->K':
                finalValue = ((value - 32) * (5 / 9)) + 273.15;
                formulaText = `((${value} °F − 32) × 5/9) + 273.15`;
                break;
            case 'K->C':
                finalValue = value - 273.15;
                formulaText = `${value} K − 273.15`;
                break;
            case 'K->F':
                finalValue = ((value - 273.15) * 9 / 5) + 32;
                formulaText = `((${value} K − 273.15) × 9/5) + 32`;
                break;
        }

        return {
            val: finalValue,
            celsiusEquivalent: celsius,
            formula: formulaText
        };
    };

    /**
     * Actualiza la interfaz gráfica y los indicadores climáticos
     */
    const updateUI = () => {
        const rawValue = tempInput.value.trim();

        // Controlar visibilidad del botón para limpiar el campo
        clearBtn.style.display = rawValue !== '' ? 'block' : 'none';

        // Validación de entrada vacía o no numérica
        if (rawValue === '' || isNaN(rawValue)) {
            if (rawValue !== '') {
                inputGroup.classList.add('invalid');
            } else {
                inputGroup.classList.remove('invalid');
            }
            resetResultCard();
            return;
        }

        inputGroup.classList.remove('invalid');
        const numericValue = parseFloat(rawValue);
        const from = fromUnit.value;
        const to = toUnit.value;

        // Ejecutar conversión
        const result = convertTemperature(numericValue, from, to);
        
        // Obtener el valor de equivalencia en Celsius para el indicador de clima
        const celsiusVal = from === 'C' ? numericValue : result.celsiusEquivalent;

        // Formatear texto de unidad destino
        const unitSymbols = { 'C': '°C', 'F': '°F', 'K': 'K' };

        // Mostrar valores en pantalla
        resultValue.textContent = Number.isInteger(result.val) 
            ? result.val 
            : result.val.toFixed(2);
            
        resultUnit.textContent = unitSymbols[to];
        resultFormula.textContent = result.formula;

        // Actualizar el indicador temático (Frío, Templado, Caliente)
        updateThermalStatus(celsiusVal);

        // Disparar animación sutil
        resultCard.classList.remove('animate');
        void resultCard.offsetWidth; // Reflow forzado para reiniciar animación
        resultCard.classList.add('animate');
    };

    /**
     * Define la clasificación de temperatura según el valor equivalente en °C
     */
    const updateThermalStatus = (celsiusTemp) => {
        resultCard.classList.remove('cold', 'neutral', 'warm');

        if (celsiusTemp <= 10) {
            resultCard.classList.add('cold');
            statusIcon.className = 'fa-solid fa-snowflake';
            statusText.textContent = 'Clima Frío';
        } else if (celsiusTemp > 10 && celsiusTemp <= 28) {
            resultCard.classList.add('neutral');
            statusIcon.className = 'fa-solid fa-cloud-sun';
            statusText.textContent = 'Clima Templado';
        } else {
            resultCard.classList.add('warm');
            statusIcon.className = 'fa-solid fa-fire';
            statusText.textContent = 'Clima Caliente';
        }
    };

    /**
     * Reinicia la tarjeta de resultado al estado por defecto
     */
    const resetResultCard = () => {
        resultValue.textContent = '--';
        resultUnit.textContent = getUnitSymbol(toUnit.value);
        resultFormula.textContent = 'Introduce un valor para ver la conversión';
        resultCard.classList.remove('cold', 'neutral', 'warm');
        statusIcon.className = 'fa-solid fa-thermometer-half';
        statusText.textContent = 'Esperando datos';
    };

    const getUnitSymbol = (unit) => {
        const symbols = { 'C': '°C', 'F': '°F', 'K': 'K' };
        return symbols[unit] || '';
    };

    /**
     * Event Listeners
     */
    tempInput.addEventListener('input', updateUI);
    fromUnit.addEventListener('change', updateUI);
    toUnit.addEventListener('change', updateUI);

    // Botón Swap (Intercambiar unidades)
    swapBtn.addEventListener('click', () => {
        const temp = fromUnit.value;
        fromUnit.value = toUnit.value;
        toUnit.value = temp;
        updateUI();
    });

    // Botón Limpiar
    clearBtn.addEventListener('click', () => {
        tempInput.value = '';
        inputGroup.classList.remove('invalid');
        tempInput.focus();
        updateUI();
    });

    // Inicializar estado base
    resetResultCard();
});
