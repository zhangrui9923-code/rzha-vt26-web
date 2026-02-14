import { SuspenseView } from "/src/views/suspenseView.jsx";
import { SearchFormView } from "/src/views/searchFormView.jsx";
import { SearchResultsView } from "/src/views/searchResultsView.jsx";

export function Search(props) {
    const ps = props.model.searchResultsPromiseState;

    function onTextChangeACB(newText) {
        props.model.setSearchQuery(newText);
    }

    function onTypeChangeACB(newType) {
        props.model.setSearchType(newType);
    }

    function onSearchACB() {
        props.model.doSearch(props.model.searchParams);
    }

    function onDishClickACB(dish) {
        props.model.setCurrentDishId(dish.id);
    }

    return (
        <div>
            <SearchFormView
                text={props.model.searchParams.query}
                type={props.model.searchParams.type}
                dishTypeOptions={["starter", "main course", "dessert"]}
                onTextChange={onTextChangeACB}
                onTypeChange={onTypeChangeACB}
                onDoSearch={onSearchACB}
            />
            {renderSearchResultsACB()}
        </div>
    );

    function renderSearchResultsACB() {
        if (ps.data) {
            return (
                <SearchResultsView
                    searchResults={ps.data}
                    onDishClick={onDishClickACB}
                />
            );
        }

        if (ps.promise) {
            return <SuspenseView promise={ps.promise} error={ps.error} />;
        }

        return <SuspenseView />;
    }
}