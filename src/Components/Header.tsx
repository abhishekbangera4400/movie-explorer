import { useState } from "react";
import { AppBar, Toolbar, IconButton, Typography, Box, TextField, Button, useMediaQuery } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../app/store";
import { fetchMovies } from "../features/movies/moviesSlice";

type Props = {
    showFavorites: boolean;
    onToggleFavorites: (next: boolean) => void;
};

export default function Header({ showFavorites, onToggleFavorites }: Props) {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch<AppDispatch>();
    const isMobile = useMediaQuery("(max-width:600px)");
    const handleSearch = () => {
        if (query.trim()) dispatch(fetchMovies(query.trim()));
    };

    return (
        <AppBar 
        className="!bg-black text-white shadow-md"
        position="static" color="default" elevation={2}>
            <Toolbar sx={{ display: "flex", gap: 2, alignItems: "center", justifyItems: "space-between" }}>


                   
                        <Box  sx={{ display: "flex", alignItems: "center", gap: 1, }}>
                            
                            <Button size="small" className="!bg-[#f5c518]" variant="contained">
                            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0, color: "#000" }}>
                              {isMobile ? "MH" : "Movie Hub"}  
                            </Typography>
                            </Button>
                            
                        </Box>
                    




                <Box sx={{ flex: 1, display: "flex", alignItems: "center",}}>
                    <TextField
                    className="!bg-white !text-black focus:border-amber-300"
                        size="small"
                        placeholder="Search movies, shows..."
                        value={query}
                        style={{ outline: "none" }}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        sx={{ mr: 1,marginLeft: isMobile ? "" : "30px", bgcolor: "background.paper", borderRadius: 1,maxWidth: isMobile ? "100%" : "600px"  }}
                        InputProps={{
                            endAdornment: (
                                <IconButton style={{ border: "none", outline: "none" }} onClick={handleSearch} aria-label="search">
                                    <SearchIcon />
                                </IconButton>
                            ),
                        }}
                        fullWidth
                    />
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    {!isMobile ? (
                    <Button
                        startIcon={<BookmarkIcon />}
                        variant={showFavorites ? "contained" : "outlined"}
                        onClick={() => onToggleFavorites(!showFavorites)}
                        style={{ border: "none", textDecoration: "none", outline: "none", color: showFavorites ? "#000" : "#fff", backgroundColor: showFavorites ? "#f5c518" : "transparent" }}
                    >
                        {"Watchlist"}
                    </Button>) : (
                        <Button
                            variant={showFavorites ? "contained" : "outlined"}
                            onClick={() => onToggleFavorites(!showFavorites)}
                            style={{ border: "none", textDecoration: "none", outline: "none", color: showFavorites ? "#000" : "#fff", backgroundColor: showFavorites ? "#f5c518" : "transparent" }}
                        >
                            <BookmarkIcon />
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}
