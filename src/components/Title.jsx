
function Title({title, children}){
return (
    <section>
        <h2>{title}</h2>
        {children}
    </section>
)}

export function Img({img, title}){
    return (
        <section>
            <img src={img} alt={title}/>
        </section>
    )}


export default Title