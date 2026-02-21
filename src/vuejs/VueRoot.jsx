import { Summary }  from "./summaryPresenter.jsx";
import { Sidebar }  from "./sidebarPresenter.jsx";
import { Search } from "./searchPresenter.jsx";
import { Details } from "./detailsPresenter.jsx";
import { SuspenseView } from "/src/views/suspenseView.jsx";
import "/src/style.css";
import { createRouter, createWebHashHistory, RouterView } from "vue-router";
import { defineComponent } from "vue";

export function makeRouter(model) {
    const SearchWithModel = defineComponent(() => () => <Search model={model} />);
    const SummaryWithModel = defineComponent(() => () => <Summary model={model} />);
    const DetailsWithModel = defineComponent(() => () => <Details model={model} />);

    return createRouter({
        history: createWebHashHistory(),
        routes: [
            { path: "/", redirect: "/search" },
            { path: "/search", component: SearchWithModel },
            { path: "/summary", component: SummaryWithModel },
            { path: "/details", component: DetailsWithModel },
        ]
    });
}

export function VueRoot(props) {
    if (!props.model.ready) {
        return <SuspenseView promise="loading" />;
    }
    return (
        <div class="flexParent">
            <div class="sidebar"><Sidebar model={props.model} /></div>
            <div class="mainContent">
                <RouterView />
            </div>
        </div>
    );
}

