export function formatPrice(price: number) {
    const reais = price / 100;
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(reais);
}