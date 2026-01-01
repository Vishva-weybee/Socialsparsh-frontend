import React from 'react'

interface Props {
    userParameters: any;
    setUserParameters: Function;
}

export const UserParameter: React.FC<Props> = ({ userParameters, setUserParameters }) => {

    const handleDelete = () => {
        setUserParameters()
    }

    return (
        <div className='row mb-3 mb-lg-0'>
            <div className='col-10'>
                <div>
                    <input type="text" placeholder='Key' className="form-control form-control-lg w-100 input-focus-border-line" />
                </div>
                <div>
                    <input type="text" placeholder='Question that takes value' className="form-control form-control-lg w-100 input-focus-border-line" />
                </div>
            </div>
            <div className='col-2'>
                <button className="border border-1 border-danger rounded-circle btn btn-sm btn-light-danger p-0 px-1" onClick={() => handleDelete()}>
                    <i className="fa-solid fa-close p-0 m-3"></i>
                </button>
            </div>
        </div>
    )
}
