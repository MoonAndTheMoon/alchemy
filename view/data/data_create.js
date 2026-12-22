window.data.create = ",,,".split(",").map( recipe => recipe ? [recipe.split("+").map(id => +id)] : null )
