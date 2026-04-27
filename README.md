# cs628-pe-mrunali# Input
The input of this program is a predefined array of movie objects stored in the MovieList component. Each movie object contains a title, genre, and release year. The user also provides input by selecting a genre from the dropdown menu and by clicking on a movie card.

# Process
The program uses React functional components and hooks to manage the movie list and selected genre. The useState hook stores the movie array and the currently selected genre. A unique list of genres is generated from the movie array and displayed in a dropdown. When the user selects a genre, the application filters the list and shows only matching movies. When a movie card is clicked, an alert displays the movie title. CSS is used to style the page and the movie cards.

# Output
The output is a movie list web page displayed in the browser. It shows all movies by default and updates the display when the user filters by genre. When a movie is clicked, an alert box appears with the selected movie title.