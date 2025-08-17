import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../app/store";
import { fetchMovies } from "../features/movies/moviesSlice";
import { TextField, Button, Box } from "@mui/material";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const handleSearch = () => {
    if (query.trim()) {
      dispatch(fetchMovies(query));
    }
  };

  return (
    <Box display="flex" gap={2} my={2}>
      <TextField
        label="Search Movies"
        variant="outlined"
        fullWidth
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button variant="contained" onClick={handleSearch}>
        Search
      </Button>
    </Box>
  );
}
