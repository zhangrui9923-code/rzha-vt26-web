export function SearchFormView(props) {
    function onTextInputACB(event) {
        if (props.onTextChange) {
            props.onTextChange(event.target.value);
        }
    }

    function onTypeSelectACB(event) {
        if (props.onTypeChange) {
            props.onTypeChange(event.target.value);
        }
    }

    function onSearchButtonACB() {
        //  改用 onDoSearch
        if (props.onDoSearch) {
            props.onDoSearch();
        }
    }

    return (
        <div>
            <input
                type="text"
                value={props.text || ""}
                onChange={onTextInputACB}
            />
            <select
                value={props.type || ""}
                onChange={onTypeSelectACB}
            >
                <option value="">Choose:</option>
                {props.dishTypeOptions?.map(function typeOptionCB(type) {
                    return <option key={type} value={type}>{type}</option>;
                })}
            </select>
            <button onClick={onSearchButtonACB}>
                Search!
            </button>
            <button onClick={function goToSummaryACB() {
                window.location.hash = "#/summary";
            }}>
                Summary
            </button>
        </div>
    );
}