
function Product({label, img, price, title, alt}) {
    return (
    <article>
        <span>{label}</span>
        <img src={img} alt={alt}/>
        <p>{title}</p>
        <h4>€{price},-</h4>
    </article>
    )
}
export default Product