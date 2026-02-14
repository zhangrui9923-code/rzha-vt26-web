/* 
   The Model keeps the state of the application (Application State). 
   It is an abstract object, i.e. it knows nothing about graphics and interaction.
*/
import {error} from "happy-dom/lib/PropertySymbol";
import { resolvePromise } from "./resolvePromise.js";
import { searchDishes, getDishDetails } from "./dishSource.js";


export const model = {
    numberOfGuests: 2,
    dishes: [],
    currentDishId: null,  // null means "intentionally empty"

    setCurrentDishId(dishId){
        this.currentDishId= dishId;
    },
    
    setNumberOfGuests(number){
        if(!Number.isInteger(number)||number<=0)
            throw new Error("number of guests not a positive integer");
        this.numberOfGuests=number;

    },
    
    addToMenu(dishToAdd){
        // array spread syntax exercise
        // It sets this.dishes to a new array [   ] where we spread (...) the elements of the existing this.dishes
        this.dishes= [...this.dishes, dishToAdd];
    },

    // filter callback exercise
    removeFromMenu(dishToRemove){
        function shouldWeKeepDishCB(dish){
            return dish.id !== dishToRemove.id;
        }
        this.dishes= this.dishes.filter(shouldWeKeepDishCB);
    },

    // TW2.2: 搜索相关
    searchParams: {  },
    searchResultsPromiseState: {},

    setSearchQuery(q) {
        this.searchParams.query = q;
    },

    setSearchType(t) {
        this.searchParams.type = t;
    },

    doSearch(params) {
        resolvePromise(searchDishes(params), this.searchResultsPromiseState);
    },

    // TW2.2: 当前菜品详情
    currentDishPromiseState: {},

    currentDishEffect() {
        if (!this.currentDishId) {
            resolvePromise(this.currentDishId, this.currentDishPromiseState);
            return;
        }
        resolvePromise(getDishDetails(this.currentDishId), this.currentDishPromiseState);
    },



 
    // more methods will be added here, don't forget to separate them with comma!
};




