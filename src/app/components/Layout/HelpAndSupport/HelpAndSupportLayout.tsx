import React, { ReactNode } from 'react'
import Logo from '../../auth/components/Logo';
import { Outlet } from 'react-router';


const HelpAndSupportLayout = () => {
    return (
        <div className="d-flex flex-column flex-lg-row flex-column-fluid h-100">
            <div className="d-flex flex-column flex-column-fluid justify-content-between align-items-center w-lg-50 p-6">
                <div className="d-flex flex-column-fluid flex-column justify-content-between align-items-center w-100">

                    <div className="container-xxl">
                        <div className="mb-5">
                            <div className="d-block d-lg-none mx-auto d-flex flex-column flex-center">
                                <Logo />
                                <div className="text-center fw-bold fs-6 text-gray-600 mt-2">
                                    Powered by
                                    <img
                                        src="/media/others/ai.svg"
                                        className="w-35px h-35px ms-2"
                                        alt="AI Button"
                                    />
                                </div>
                            </div>
                            <div className="d-none d-lg-block w-100">
                                <Logo />
                            </div>
                        </div>
                    </div>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}

export default HelpAndSupportLayout