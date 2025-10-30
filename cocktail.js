const form = document.getElementById('cocktailForm');
const container = document.getElementById('recipeContainer');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('cocktailName').value;
    const ingredients = document.getElementById('ingredients').value.split(',');
    const imageURL = document.getElementById('imageURL').value ; //|| 'https://via.placeholder.com/350x250.png?text=Cocktail+Image';

    const card = document.createElement('div');
    card.className = 'cards';

    card.innerHTML = `
    <div class="images">
      <img src="${imageURL}" alt="${name}">
    </div>
    <div class="description">
      <div class="title">
        <h1>${name}</h1>
      </div>
      <div class="content">
        <h2>Ingredients</h2>
        <ul><b>${ingredients.map(ing => `<li>${ing.trim()}</li>`).join('')}</b></ul>
        <button id="buttons">See Details</button>
      </div>
    </div>
  `;

    container.prepend(card);
    form.reset();
});

document.addEventListener('DOMContentLoaded', () => {
    const cocktailsLink = document.querySelector('a[href="#cocktails"]');
    const contactLink = document.querySelector('a[href="#contact"]');
    const cocktailsSection = document.getElementById('cocktails');
    const contactSection = document.getElementById('contact');

    cocktailsLink.addEventListener('click', (e) => {
        e.preventDefault();
        cocktailsSection.scrollIntoView({ behavior: 'smooth' });
    });

    contactLink.addEventListener('click', (e) => {
        e.preventDefault();
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
});
