import "/src/teacherFetch.js"; // protection against fetch() in infinite loops
import { reactive } from "vue";
import { model } from "/src/DinnerModel.js";
import { connectToPersistence } from "/src/firestoreModel.js";

export const reactiveModel= reactive(model);




// ------ for Lab debug purposes ----------
// making the reactive model available at the browser JavasScript Console
window.myModel= reactiveModel;


// making some example dishes available 
import {dishesConst} from "/src/dishesConst.js";
window.dishesConst= dishesConst;


import { searchDishes, getDishDetails } from "/src/dishSource.js";
window.searchDishes = searchDishes;
window.getDishDetails = getDishDetails;

import { getMenuDetails } from "/src/dishSource.js";
window.getMenuDetails = getMenuDetails;


// myModel.addToMenu(dishesConst[0]);   // French toast
// myModel.addToMenu(dishesConst[1]);   // Sourdough Starter
// myModel.addToMenu(dishesConst[4]);   // Meat balls (id: 100)
// myModel.addToMenu(dishesConst[5]);   // Chocolate Ice cream (id: 200)
// myModel.setNumberOfGuests(5); //You can test with more/different dishes


import { watch } from "vue";

// 初始搜索
myModel.doSearch({});

// 监听 currentDishId 变化
watch(
    function getCurrentDishIdACB() {
        return myModel.currentDishId;
    },
    function currentDishEffectACB() {
        myModel.currentDishEffect();
    }
);

connectToPersistence(reactiveModel, watch);

