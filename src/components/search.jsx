
import React from "react";

const Search = ({searchterm,setsearchterm}) =>{

    return(

        <div className="search">

            <div>
                <img src="Search-Input.png"  alt="search-bar"/>

                <input
                type="text"
                placeholder="SEARCH 300+ MOVIES"
                value={searchterm}
                onChange={(e)=>setsearchterm(e.target.value)}
                />

            </div>
        </div>


    )
}

export default Search;
