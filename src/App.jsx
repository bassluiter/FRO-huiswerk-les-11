import './App.css'
import Button from "./components/button.jsx";
import Product from "./components/Product.jsx";
import bag1 from "./assets/bag_1.png";
import bag2 from "./assets/bag_2.png";
import bag3 from "./assets/bag_3.png";
import bag4 from "./assets/bag_4.png";
import brand from "./assets/brand.png";
import story from "./assets/our_story.png";
import Title, {Img} from "./components/Title.jsx"


function App() {
    return (
        <>
            <h1>Handbags & Purses</h1>
            <nav>
                <Button text="to the collection" onClick={() => print()}/>
                <Button text="shop all bags" onClick={() => print()}/>
                <Button text="pre-orders" disabled={true} onClick={() => print()}/>
            </nav>
          <main>
              <Product
              title="The handy bag"
              img={bag1}
              alt="handbag"
              label="Best seller"
              price={400}
              />
              <Product
                  label="Best seller"
                  img={bag2}
                  alt="handbag"
                  title="The stylish bag"
                  price={250}
              />
              <Product
                  label="New collection"
                  img={bag3}
                  alt="handbag"
                  title="The simple bag"
                  price={300}
              />
              <Product
                  label="New collection"
                  img={bag4}
                  alt="handbag"
                  title="The trendy bag"
                  price={150}
              />
          </main>
          <footer>
              <Title
                  title="The Brand"
              >
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores atque consequuntur deleniti veniam voluptates! A facere laboriosam minus sapiente suscipit.</p>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores atque consequuntur deleniti veniam voluptates! A facere laboriosam minus sapiente suscipit.</p>
              </Title>
              <Img img={brand}
                   title="The Brand"
              />

              <Img img={story}
                     title="Our Story"
              />
              <Title
                  title="Our Story"
              >
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Culpa, odit, reprehenderit? Adipisci aliquam commodi delectus deserunt ex facilis iste minima nihil non perspiciatis, praesentium quas quibusdam reiciendis, reprehenderit vel.
                      Aspernatur assumenda eius in iure natus quam sed soluta ullam voluptate.</p>
              </Title>
          </footer>
      </>
  )
}

export default App
