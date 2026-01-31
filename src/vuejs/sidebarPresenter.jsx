import { SidebarView } from "/src/views/sidebarView.jsx";

export function Sidebar(props){

    function numberChangeACB(newNumber){
        try {
            props.model.setNumberOfGuests(newNumber);
        } catch(error) {
            console.log(error.message);
        }
    }

    function removeDishACB(dish){
        props.model.removeFromMenu(dish);
    }

    // ✅ 添加菜品点击处理
    function dishClickACB(dish){
        props.model.setCurrentDishId(dish.id);
    }

    return (
        <SidebarView
            number={props.model.numberOfGuests}
            dishes={props.model.dishes}
            onNumberChange={numberChangeACB}
            onRemoveDish={removeDishACB}
            onDishClick={dishClickACB}  // ✅ 传递新的回调
        />
    );
}