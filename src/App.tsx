import { Container } from "@mui/material";
import { useState } from "react";
import Header from "./Components/Header";
import MovieList from "./Components/MovieList";

export default function App() {
  const [showFavorites, setShowFavorites] = useState(false);

  return (
    <>
     <Header showFavorites={showFavorites} onToggleFavorites={setShowFavorites} />
     <Container maxWidth={false} sx={{ mt: 2, mb: 4 }}>
      <MovieList showFavorites={showFavorites} />
      </Container>
      </>
  );
}
