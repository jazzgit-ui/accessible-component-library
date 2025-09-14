import Navigation from "./components/Navigation";
import MyForm from "./components/MyForm";
import "./App.css";

function App() {
  return (
    <>
      <Navigation />
      <main>
        <section id="home" className="p-5 text-center bg-light">
          <h1>Welcome to My App</h1>
          <p>Simple React App with Navigation and Form by Jazz Peña</p>
        </section>
        <MyForm />
        <section id="about" className="p-5 text-center">
          <h2>About</h2>
          <p>This is app is for Activity 2.1: Create and Submit an Accessible Component Library.</p>
        </section>
      </main>
    </>
  );
}

export default App;
