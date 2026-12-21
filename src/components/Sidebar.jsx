import {
    LayoutDashboard,
    CheckSquare,
    Columns3,
    CalendarDays,
    Bot,
    Settings,
    Sparkles
} from "lucide-react"

function Sidebar() {

    return (
        <aside className="sidebar">
            <div className="logo">
                <Sparkles size={25} />
                <h2>TaskFlow</h2>
            </div>

            <p className="menu-label">MENU</p>

            <nav>

                <a className="nav-item active">
                    <LayoutDashboard size={19}/>
                </a>

                <a className="nav-item">
                    <CheckSquare size={19}/>
                </a>

                <a className="nav-item">
                    <Columns3 size={19}/>
                </a>

                <a className="nav-item">
                <CalendarDays size={19}/>
                </a>

                <a className="nav-item">
                <Bot size={19}/>
                </a>

                <a className="nav-item">
                <Sparkles size={19}/>
                </a>

            </nav>

            <div className="profile">

                <div className="avtar">CB</div>

                <div>
                    <h4>CodeBeast</h4>
                    <p>Free Plan</p>
                </div>
 
            </div>


        </aside>
    )


}

export default Sidebar