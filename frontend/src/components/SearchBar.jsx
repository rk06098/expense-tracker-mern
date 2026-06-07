

export default function SearchBar({
    search,
    setSearch, darkMode
}){

    return(

        <div>

            <h3>Search Expense</h3>
            <input
                type="text"
                placeholder="Search Expense..."
                value={search}
                onChange={(e)=>
                    setSearch(e.target.value)
                }
                 style={{background: darkMode ? "#333" : "#fff",
                    color: darkMode ? "#fff" : "#000",
                     border:  darkMode ? "1px solid white" : "1px solid grey",
                 }}
            />

        </div>

    )

}