export default function CategoryFilter({
    category,
    setCategory,
    darkMode
}) {

    return (

        <div>

            <h3>Filter By Category</h3>

            <select
                value={category}
                onChange={(e) =>
                    setCategory(e.target.value)
                }
                 style={{background: darkMode ? "#333" : "#fff",
                    color: darkMode ? "#fff" : "#000",
                     border:  darkMode ? "1px solid white" : "1px solid grey",
                 }}
            >

                <option value="All">
                    All
                </option>

                <option value="Food">
                    Food
                </option>

                <option value="Travel">
                    Travel
                </option>

                <option value="Bills">
                    Bills
                </option>

                <option value="Shopping">
                    Shopping
                </option>

                <option value="Entertainment">
                    Entertainment
                </option>

                <option value="Other">
                    Other
                </option>

            </select>

        </div>

    )

}