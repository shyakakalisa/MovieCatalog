const favoriteButtons = document.querySelectorAll('.favorite');
favoriteButtons.forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = "💖 Favorited!";
  });
});
