import { Link } from "react-router-dom"

function Navbar(){
    return (
        <div className="bg-orange-500 text-white px-4 py-2 flex justify-between items-center">
            <h1 className="text-2xl font-bold">Task Manager</h1>

            <div className="flex gap-3 mx-4">
                <Link to="/"><p className="hover:underline">Home</p></Link>
                <Link to="/about"><p className="hover:underline">About</p></Link>
            </div>
        </div>
    )
}

export default Navbar