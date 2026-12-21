import {Bell , Search , Plus} from "lucide-react"

function Header() {

    return (
        <header className="header">

            <div>
                <h2>Dashboard</h2>
                <p>Welcome Back !!</p>
            </div>

            <div className="header-actions">

                <div className="search-box">
                    <Search size={18}/>
                    <input type="text"
                    placeholder="Search task ....." />
                </div>

                <button className="icon-button">
                    <Bell size={20}/>
                </button>

                <button className="add-button">
                    <Plus size={18}/>
                </button>
            </div>

        </header>


    )

}

export default Header