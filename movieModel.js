
const movies = [
	{ id: 1, title: "Guelwaar", director: "Ousmane Sembene", year: 1992 },
	{ id: 2, title: "La Noire de", director: "Ousmane Sembene", year: 1966 },
	{ id: 3, title: "Touki Bouki", director: "Djibril Diop Mambéty", year: 1973 }
];

function getAll() {
	return movies;
}

function getById(id) {
	return movies.find(m => m.id === Number(id)) || null;
}

module.exports = {
	getAll,
	getById
};
