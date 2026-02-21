// un-comment when needed:
import {sortIngredients} from "/src/utilities.js";
import "/src/style.css"

/* Functional JSX component. Name must start with capital letter */
export function SummaryView(props){
    const personText = props.people === 1 ? "person" : "persons";
    const sortedIngredients = sortIngredients(props.ingredients || []);
    return (
        <div className="debug">
            <button style={{float: "right"}} onClick={function backToSearchACB() {
                window.location.hash = "#/search";
            }}>
                Back to search!
            </button>
            Summary for <span title="nr guests">{props.people}</span> {personText}:

            <table>
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Aisle</th>
                    <th>Quantity</th>
                    <th>unit</th>
                </tr>
                </thead>
                <tbody>
                {
                    sortedIngredients.map(ingredientTableRowCB)
                }
                </tbody>
            </table>
        </div>
    );

    /* callback for Array Rendering in TW 1.3 */
    function ingredientTableRowCB(ingr) {
        const totalAmount = (ingr.amount * props.people).toFixed(2);
        return <tr key={ /* Reflect on what's a key in array rendering! */ ingr.id } >
                 <td>{ingr.name}</td>
                 <td>{ingr.aisle}</td>
                 <td className="number">{totalAmount}</td>
                 <td>{ingr.unit||""}</td>
               </tr>;
    }
}

