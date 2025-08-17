import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import {
  Card,
  CardMedia,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Grid,
  useMediaQuery,
} from "@mui/material";
import { toggleFavorite, fetchMovieDetails, clearSelectedMovie } from "../features/movies/moviesSlice";

type Props = {
  showFavorites?: boolean;
};

export default function MovieList({ showFavorites = false }: Props) {
  const dispatch = useDispatch<AppDispatch>();
  const { movies, status, favorites, selectedMovie, detailsStatus } = useSelector((state: RootState) => state.movies);
  const isMobile = useMediaQuery("(max-width:600px)");

  if (status === "loading") return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80vh" }}>
      <CircularProgress color="inherit" />
    </div>
  );
  if (status === "failed") return <p>Error fetching movies.</p>;
  if (!movies.length && !favorites.length) return <p>No movies found. Try searching!</p>;

  const isFavorite = (imdbID: string) => !!favorites.find((m: any) => m.imdbID === imdbID);

  const openDetails = (imdbID: string) => {
    dispatch(fetchMovieDetails(imdbID));
  };

  const handleCloseDetails = () => {
    dispatch(clearSelectedMovie());
  };

  return (
    <>
      <div style={{ padding: 8 }}>
        <Grid container spacing={2} sx={{ display: isMobile ? "flex" : "", flexDirection: isMobile ? "column" : "", }}>
          {(showFavorites ? favorites : movies).map((movie: any) => (
            <Grid item key={movie.imdbID} xs={12} sm={6} md={4} lg={3} >
              <Card>

                <BookmarkIcon
                  onClick={() => dispatch(toggleFavorite(movie))}
                  style={{ color: isFavorite(movie.imdbID) ? "#f5c518" : "#fff", opacity: isFavorite(movie.imdbID) ? 1 : 0.3 }}
                  className={`
        absolute 
        cursor-pointer
        z-20 
        text-white 
        !w-10
        !h-10
        opacity-30 
        hover:opacity-100 
        hover:text-[#f5c518]
       
      `}
                />
                <CardMedia
                  component="img"
                  image={movie.Poster}
                  alt={movie.Title}
                  onClick={() => openDetails(movie.imdbID)}
                  sx={{ cursor: "pointer", height: 350, objectFit: "cover" }}
                >

                </CardMedia>


              </Card>
            </Grid>
          ))}
        </Grid>
      </div>
      <Dialog open={!!selectedMovie || detailsStatus === "loading"} onClose={handleCloseDetails} maxWidth="sm" fullWidth>
        <DialogTitle>{selectedMovie ? selectedMovie.Title : "Loading..."}</DialogTitle>
        <DialogContent>
          {detailsStatus === "loading" && (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "auto" }}>
              <CircularProgress color="inherit" />
            </div>
          )}
          {selectedMovie && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <img src={selectedMovie.Poster} alt={selectedMovie.Title} style={{ width: 150, maxHeight: 250 }} />
              <div>
                <Typography variant="subtitle1">{selectedMovie.Year} • {selectedMovie.Runtime} • {selectedMovie.Genre}</Typography>
                <Typography variant="body2" paragraph>{selectedMovie.Plot}</Typography>
                <Typography variant="body2">Director: {selectedMovie.Director}</Typography>
                <Typography variant="body2">Actors: {selectedMovie.Actors}</Typography>
                <Typography variant="body2">IMDB Rating: {selectedMovie.imdbRating}</Typography>
              </div>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDetails}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
