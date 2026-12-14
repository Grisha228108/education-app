export function getOrder() {
    const prevValue = parseInt(localStorage.getItem("order"))
    localStorage.setItem("order", prevValue+1)
    return prevValue
}