import { SuspenseView } from "/src/views/suspenseView.jsx";
import { DetailsView } from "/src/views/detailsView.jsx";

export function Details(props) {
    const ps = props.model.currentDishPromiseState;

    function addToMenuACB() {
        props.model.addToMenu(ps.data);
    }

    function dishIsInMenuCB(d) {
        return d.id === props.model.currentDishId;
    }

    if (ps.data) {
        const isDishInMenu = Boolean(props.model.dishes.find(dishIsInMenuCB));

        return (
            <DetailsView
                dishData={ps.data}
                guests={props.model.numberOfGuests}
                isDishInMenu={isDishInMenu}
                onAddToMenu={addToMenuACB}
            />
        );
    }

    return <SuspenseView promise={ps.promise} error={ps.error} />;
}