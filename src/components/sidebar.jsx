import './styling/sidebarStyles.css'

export default function Sidebar(){
    return(
        <div className="w-full h-full flex flex-col items-center justify-start py-20 px-10">
            {/* <h1 className="text-3xl"> Inventory Dashboard</h1> */}
            <div className="w-full">
                <nav className="navbuttons">
                    <ul>
                        <li>
                            <a href="/">Dashboard</a>
                        </li>
                        <li>
                            <a href="/">Products</a>
                        </li>
                        <li>
                            <a href="/">Categories</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}