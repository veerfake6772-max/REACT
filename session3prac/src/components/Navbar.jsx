import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <nav
                className="navbar navbar-expand-sm navbar-dark bg-dark"
            >
                <div className="container">
                    <NavLink className="navbar-brand" to="#">Navbar</NavLink>
                    <button
                        className="navbar-toggler d-lg-none"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapsibleNavId"
                        aria-controls="collapsibleNavId"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="collapsibleNavId">
                        <ul className="navbar-nav me-auto mt-2 mt-lg-0">
                            <li className="nav-item">
                                <NavLink className="nav-link active" to="/home" aria-current="page"
                                >Home
                                    <span className="visually-hidden">(current)</span></NavLink>
                            </li>
                            <NavLink className="nav-link active" to="/about" aria-current="page"
                            >About US
                                <span className="visually-hidden">(current)</span></NavLink>
                            <NavLink className="nav-link active" to="/contact" aria-current="page"
                            >Contact Us
                                <span className="visually-hidden">(current)</span></NavLink>



                        </ul>
                        <form className="d-flex my-2 my-lg-0">
                            <input
                                className="form-control me-sm-2"
                                type="text"
                                placeholder="Search"
                            />
                            <button
                                className="btn btn-outline-success my-2 my-sm-0"
                                type="submit"
                            >
                                Search
                            </button>
                        </form>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Navbar