export default function Card({ comic }) {
  return (
    <div
      // style={{
      //   backgroundColor:
      //     item.type === "comic book" ? "#add8e6" : "#ffffff",
      // }}
      className="col"
    >
      <img src={comic.thumb} alt="" />
      <h3>{comic.title}</h3>
      <p>Artisti: {comic.artists.join(", ")}</p>
      {/* <ul>
                {item.artists.map((artist, index) => (
                  <li key={index}>{artist}</li>
                ))}
              </ul> */}
    </div>
  );
}
