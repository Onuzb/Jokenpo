const options = ['pedra', 'papel', 'tesoura'];

function play(playerChoice) {
    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = options[randomIndex];

    document.getElementById('player-choice').textContent = playerChoice.toUpperCase();
    document.getElementById('computer-choice').textContent = computerChoice.toUpperCase();

    const resultElement = document.getElementById('result');

    if (playerChoice === computerChoice) {
        resultElement.textContent = "Empate! 🤝";
        resultElement.style.color = "#ffff00";
    } 
    else if (
        (playerChoice === 'pedra' && computerChoice === 'tesoura') ||
        (playerChoice === 'papel' && computerChoice === 'pedra') ||
        (playerChoice === 'tesoura' && computerChoice === 'papel')
    ) {
        resultElement.textContent = "Você Ganhou! 🎉";
        resultElement.style.color = "#00b81f";
    } 
    else {
        resultElement.textContent = "Você Perdeu! 😢";
        resultElement.style.color = "#ac0c0c";
    }
}