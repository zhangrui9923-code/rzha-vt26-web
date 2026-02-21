import { Summary }  from "./summaryPresenter.jsx";
import { Sidebar }  from "./sidebarPresenter.jsx";
import { Search } from "./searchPresenter.jsx";
import { Details } from "./detailsPresenter.jsx";
import { SuspenseView } from "/src/views/suspenseView.jsx";
import "/src/style.css";
import { createRouter, createWebHashHistory, RouterView } from "vue-router";

export function makeRouter(model) {
    function SearchWithModel() { return <Search model={model} />; }
    function SummaryWithModel() { return <Summary model={model} />; }
    function DetailsWithModel() { return <Details model={model} />; }

    return createRouter({
        history: createWebHashHistory(),
        routes: [
            { path: "/", component: SearchWithModel },
            { path: "/search", component: SearchWithModel },
            { path: "/summary", component: SummaryWithModel },
            { path: "/details", component: DetailsWithModel },
        ]
    });
}

function VueRoot(props){
    if (!props.model.ready) {
        return <SuspenseView promise="loading" />;
    }
    return (
        <div class="flexParent">
            <div class="sidebar"><Sidebar model={props.model}/></div>
            <div class="mainContent">
                <RouterView />
            </div>
        </div>
    );
}

export {VueRoot}

