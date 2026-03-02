import { sortDishes, dishType, menuPrice } from "/src/utilities.js";
import "/src/style.css";

export function SidebarView(props){

    function decreaseGuestsACB(){
        props.onNumberChange(props.number - 1);
    }

    function increaseGuestsACB(){
        props.onNumberChange(props.number + 1);
    }

    function dishTableRowCB(dish){
        function removeDishACB(){
            props.onRemoveDish(dish);
        }

        // 添加菜品点击回调
        function dishClickACB(){
            props.onDishClick(dish);
        }

        return (
            <tr key={dish.id}>
                <td>
                    <button onClick={removeDishACB}>
                        x
                    </button>
                </td>
                <td>
                    {/* 添加 onClick 事件 */}
                    <a href="#/details"  onClick={dishClickACB}>
                        {dish.title}
                    </a>
                </td>
                <td>{dishType(dish)}</td>
                <td className="number">{(dish.pricePerServing * props.number).toFixed(2)}</td>
            </tr>
        );
    }

    const sortedDishes = sortDishes(props.dishes);
    const total = (menuPrice(props.dishes) * props.number).toFixed(2);

    return (
        <div className="debug">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=250" alt="restaurant"
                 style={{width: "100%"}}/>
            <div>
                <button
                    onClick={decreaseGuestsACB}
                    disabled={props.number <= 1}//如果人数 ≤ 1 这个按钮 不可点击（灰掉）
                >
                    -
                </button>
                <span> {props.number} </span>
                <button onClick={increaseGuestsACB}>
                    +
                </button>
            </div>

            <table>
                <tbody>
                {sortedDishes.map(dishTableRowCB)}
                <tr>
                    <td></td>
                    <td>Total:</td>
                    <td></td>
                    <td className="number">{total}</td>
                </tr>
                </tbody>
            </table>
        </div>
    );
}