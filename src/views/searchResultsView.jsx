export function SearchResultsView(props) {
    function dishItemCB(dish) {
        //  改成 ACB 结尾（异步回调）
        function dishClickACB() {
            if (props.onDishClick) props.onDishClick(dish);
            window.location.hash = "#/details";
        }

        return (
            <span
                key={dish.id}
                onClick={dishClickACB}
                style={{
                    display: 'inline-block',
                    width: '150px',
                    margin: '10px',
                    textAlign: 'center',
                    verticalAlign: 'top'
                }}
            >
                <img
                    src={dish.image}
                    height={100}
                    alt={dish.title}
                />
                <div>{dish.title}</div>
            </span>
        );
    }

    return (
        <div>
            {props.searchResults?.map(dishItemCB)}
        </div>
    );
}