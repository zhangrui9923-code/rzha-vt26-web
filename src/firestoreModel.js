// initialize Firebase app
import { initializeApp } from "firebase/app";
import {getFirestore, doc, setDoc, getDoc} from "firebase/firestore";


// uncomment the following lines when you have your firebaseConfig. Understand what the lines are doing!
import {firebaseConfig} from "/src/firebaseConfig.js";
const app= initializeApp(firebaseConfig);
const db= getFirestore(app);
window.db= db;

// make doc and setDoc available at the Console for testing
window.doc= doc;
window.setDoc= setDoc;


/* Replace NN with your TW2_TW3 group number! */
const COLLECTION="dinnerModel743";
const DOC_NAME = "myDinnerModel";

// TODO: read the code above
// TODO: export the function connectToPersistence, it can be empty for starters

export function connectToPersistence(model, watchFunction) {
    const firestoreDoc = doc(db, COLLECTION, DOC_NAME);
    // ACB1: 监听哪些属性变化（numberOfGuests, dishes, currentDishId）
    function modelToPersistACB() {
        return [model.numberOfGuests, model.dishes, model.currentDishId];
    }

    // ACB2: 当上面的属性变化时，保存到 Firestore
    function saveToFirestoreACB() {
        if (!model.ready) return;  // 只在 ready 时保存，避免读取时的无限循环

        setDoc(firestoreDoc, {
            numberOfGuests: model.numberOfGuests,
            dishes: model.dishes,
            currentDishId: model.currentDishId
        }, {merge: true})?.catch(console.error);
    }

    // 安装 side effect 监听
    watchFunction(modelToPersistACB, saveToFirestoreACB);

    // 从 Firestore 读取数据，读取期间设置 ready = false 防止竞态
    model.ready = false;

    getDoc(firestoreDoc).then(function readFromFirestoreACB(docSnap) {
        const data = docSnap.data();
        if (data) {
            model.numberOfGuests = data.numberOfGuests ?? 2;
            model.dishes = data.dishes ?? [];
            model.currentDishId = data.currentDishId ?? null;
        } else {
            // 云端没有数据时，使用默认值
            model.numberOfGuests = 2;
            model.dishes = [];
            model.currentDishId = null;
        }
        model.ready = true;  // 读取完成，最后设置 ready
    }).catch(function handleErrorACB(error) {
        console.error(error);
    });
}












