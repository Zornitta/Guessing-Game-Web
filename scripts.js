//Valores universais
const maxGuesses = 10;
let remainingGuesses = maxGuesses;
let chosenNumber = Math.floor(Math.random()*100)+1;
console.log(chosenNumber);

//Funçõe Utilitárias
const getElement = (id) => document.getElementById(id);
const isNotANumber = (number) => isNaN(number);
const isDecimal = (number) => number % 1 !== 0;
const negativeNumber = (number) => number < 0;
const isInRange = (number) => number >= 1 && number <= 100;
const cleanField = () => getElement('number').value = '';
const restartGame = () => window.location.reload();
//Funções pegar número
const getNumber = () => parseFloat(getElement("number").value);
const playAgain = getElement("play-again");
const setResult = (text, subtext, state) => {
    const result = getElement("result");
    const subresult = getElement("subresult");
    result.textContent = text;
    subresult.textContent = subtext;
    result.classList.remove('result-win', 'result-lose', 'result-hint');
    subresult.classList.remove('subresult-win', 'subresult-lose', 'subresult-hint');
    if (state) {
        result.classList.add(state);
        subresult.classList.add(state.replace('result-', 'subresult-'));
    }
};


function guessTry() {
    const guess = getNumber();

    if (isNotANumber(guess)) {
        alert("Insira um número.");
        return;
    }
    if (isDecimal(guess)) {
        alert("Valor inválido! O número não pode ser decimal.");
        return;
    }
    if (negativeNumber(guess)) {
        alert("Valor inválido! O número não pode ser negativo.");
        return;
    }
    if (!(isInRange(guess))) {
        alert("Valor inválido! O número está fora do escopo.");
        return;
    }


    if (guess === chosenNumber) {
        
        setResult(`Parabéns!`, ` você acertou o número.` , 'result-win');
        //* *Desabilita o botão*********** */
        document.getElementById('guess-button').disabled = true;
        playAgain.style.display = 'block';
        return;

    } else {
            
        remainingGuesses--;
        getElement("guessTries").textContent = remainingGuesses;
        if (remainingGuesses == 0) {
                
            setResult(`Você Perdeu!`, `O numero era: ` + chosenNumber, 'result-lose');
            document.getElementById('guess-button').disabled = true;
            cleanField();
            playAgain.style.display = 'block';

            return;
        } else {

            if (guess > chosenNumber) {
                    
                setResult(`Errou`, `O número é menor que o tentado.`, 'result-hint');
                cleanField();
            } else {

                setResult(`Errou`, `O número é maior que o tentado.`, 'result-hint');
                cleanField();
            }
        }
        return;
    }
}