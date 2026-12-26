import { useState } from "react";
import "./BookmarkButton.css";

const BookmarkButton = ({ scholarshipId }) => {

    const [bookmarked, setBookmarked] = useState(false);

    const handleBookmark = () => {

        // API call will be added next
        setBookmarked(!bookmarked);

    };

    return (

        <button
            className={bookmarked ? "bookmark active" : "bookmark"}
            onClick={handleBookmark}
        >

            {bookmarked ? "❤️ Bookmarked" : "🤍 Bookmark"}

        </button>

    );

};

export default BookmarkButton;