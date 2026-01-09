import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    LayoutDashboard, Users, Warehouse, Pickaxe, Receipt, ReceiptText, BookUser, Banknote, BaggageClaim, Truck, TramFront, ContactRound, UserRound, Wallet, QrCode, User, UserCheck, FileUser,
    ChevronDown
} from 'lucide-react';


const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div>
            <div className='w-70 flex flex-nowrap justify-center h-screen mt-0 shadow-ml-5d bg-#677788 overflow-hidden fixed'>

                <div className='overflow-hidden flex flex-col gap-6 fixed px-10 shrink-0 overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-100 scrollbar-track-gray-100 overflow-x-hidden h-[85vh] mt-5'>
                    <Link to="/dashboard" className="flex items-center gap-5 -ml-5">
                        <LayoutDashboard size={15} color="grey" />
                        <span className="text-Black font-normal">Dashboard</span>
                    </Link>

                    <Link to="/userManagement" className="flex items-center gap-5 -ml-5" onClick={() => {
                                                                                         console.log("clicked");
                                                                                         navigate("/userManagement")}}>
                        <Users size={15} color="grey" />
                        <span className="text-Black font-normal">User Management</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <Warehouse size={15} color="grey" />
                        <span className="text-Black font-normal">Inventory</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <Pickaxe size={15} color="grey" />
                        <span className="text-Black font-normal">Sowing</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <Banknote size={15} color="grey" />
                        <span className="text-Black font-normal">Billing</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <ReceiptText size={15} color="grey" />
                        <span className="text-Black font-normal">UnBill</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <BookUser size={15} color="grey" />
                        <span className="text-Black font-normal">Booking</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <Receipt size={15} color="grey" />
                        <span className="text-Black font-normal">Invoice Details</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <BaggageClaim size={15} color="grey" />
                        <span className="text-Black font-normal">Dispatch Department</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <Truck size={15} color="grey" />
                        <span className="text-Black font-normal">Transport Department</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <TramFront size={15} color="grey" />
                        <span className="text-Black font-normal">Ledger Management</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <ContactRound size={15} color="grey" />
                        <span className="text-Black font-normal">Accounts</span>
                    </Link>

                    {/* <Link to="/" className="flex items-center gap-5">
                        <UserRound size={15} color="grey" />
                        <span className="text-Black font-normal">HR Management</span>
                    </Link> */}
                    <div
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center justify-between cursor-pointer">

                        <div className="flex items-center gap-5 -ml-5">
                            <UserRound size={15} color="grey" />
                            <span className="text-black font-normal">HR Management</span>
                        </div>

                        <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                }`}
                        />
                    </div>

                    {isOpen && (
                        <div className="ml-8  flex flex-col gap-2 text-ml-5d">
                            <Link to="/hr">View All</Link>
                            <Link to="/hr/attendance">Attendance</Link>
                            <Link to="/hr/advance-borrowing">Advance / Borrowing</Link>
                            <Link to="/hr/salary">Salary</Link>
                        </div>
                    )}


                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <Wallet size={15} color="grey" />
                        <span className="text-Black font-normal">Expenses</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <FileUser size={15} color="grey" />
                        <span className="text-Black font-normal">Reports</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <QrCode size={15} color="grey" />
                        <span className="text-Black font-normal">QR Code</span>
                    </Link>

                    <Link to="/" className="flex items-center gap-5 -ml-5">
                        <UserCheck size={15} color="grey" />
                        <span className="text-Black font-normal">Users</span>
                    </Link>



                </div>
            </div>


        </div>
    )
}

export default Sidebar