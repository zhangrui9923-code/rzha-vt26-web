export function DetailsView(props) {
    function addToMenuACB() {
        if (props.onAddToMenu) {
            props.onAddToMenu();
        }
        window.location.hash = "#/search";
    }

    function cancelACB() {
        window.location.hash = "#/search";
    }

    const dish = props.dishData;

    if (!dish) {
        return <div>No dish data</div>;
    }

    return (
        <div>
            <h3>{dish.title}</h3>
            <img src={dish.image} alt={dish.title} height={200} />

            <p>Price: {dish.pricePerServing.toFixed(2)} SEK</p>
            <p>For {props.guests} guests: {(dish.pricePerServing * props.guests).toFixed(2)} SEK</p>

            <h4>Ingredients:</h4>
            <ul>
                {dish.extendedIngredients?.map(function ingredientCB(ing) {
                    return (
                        <li key={ing.id}>
                            {ing.name}: {ing.amount} {ing.unit}
                        </li>
                    );
                })}
            </ul>

            <h4>Instructions:</h4>
            <p>{dish.instructions || "No instructions available"}</p>

            {dish.sourceUrl && (
                <a href={dish.sourceUrl} target="_blank" rel="noopener noreferrer">
                    More information
                </a>
            )}

            <div>
                <button
                    onClick={addToMenuACB}
                    disabled={props.isDishInMenu}
                >
                    Add to menu
                </button>
                <button onClick={cancelACB}>Cancel</button>
            </div>
        </div>
    );
}