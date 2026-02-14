export function SuspenseView(props) {
    // 情况1: 有错误 → 显示错误信息
    if (props.error) {
        return <span>Error: {props.error.message || "big mistake"}</span>;
    }

    // 情况2: 有 promise（加载中）→ 显示加载图片
    if (props.promise) {
        return <img src="https://brfenergi.se/iprog/loading.gif" alt="Loading" />;
    }

    // 情况3: 都没有 → 显示 no data
    return <span>no data</span>;
}