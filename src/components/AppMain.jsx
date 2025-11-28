import Card from "./Card";
export default function AppMain({ comics }) {
  return (
    <main>
      <div className="container">
        <h1>Lista di comics</h1>
        <div className="flex wrap">
          {comics.map((singleComic) => (
            <Card key={singleComic.id} comic={singleComic} />
          ))}
        </div>
      </div>
    </main>
  );
}
