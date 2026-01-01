import React, { useState } from 'react'
import SingleChoiceComponent from '../SingleChoiceComponent';
import { UserParameter } from './UserParameter';

interface apiPropModel {
    frontendId: string;
    question: string;
    userParameters: userParameterModel[];
}

interface userParameterModel {
    frontendId: string;
    quesType: "Text" | "Single Choice";
    ques: string;
    parentId: string;
    options: [];
}

interface optionsModel {

}

export const ApiComponent = (props: any) => {

    const { targetComponent, customeMessageIsValid, setIsValueChanged, chatFlow, setCustomeMessageIsValid, botIsUpdated } = props;
    const [userParameters, setUserParameters] = useState<userParameterModel[]>([]);

    return (
        <div>
            <div className='mb-3'>
                <label className="custom-label d-block fs-6 fw-bold text-gray-500">Enter your Api endpoint here</label>
                <textarea
                    className="form-control resize-none form-control-lg overflow-hidden w-100 input-focus-border-line"
                    rows={1}
                    name="text"
                    id="text"
                    placeholder='http://api.demo.in/example'
                />
            </div>
            <div className='mb-3'>
                <label className="custom-label d-block fs-6 fw-bold text-gray-500">Fixed Parameter <span className='fs-8'>{"(if any)"}</span></label>
                <div className='custom-options border rounded border-secondary p-2 text-center'>
                    <button
                        className="border border-1 border-primary btn btn-light-primary m-1 p-0 rounded-circle"
                        data-tooltip="Add Parameters"
                    >
                        <i className="fa-solid fa-plus p-0 m-3"></i>
                    </button>
                </div>
                {/* <div className='row mb-3 mb-lg-0'>
                    <div className='col-4'>
                        <input type="text" placeholder='Key' className="form-control form-control-lg w-100 input-focus-border-line" />
                    </div>
                    <div className='col-8'>
                        <input type="text" placeholder='value' className="form-control form-control-lg w-100 input-focus-border-line" />
                    </div>
                </div> */}
            </div>

            <div className='separator separator-dashed border-gray-500 my-5'></div>

            <div className='mb-3'>
                <label className="custom-label d-block fs-6 fw-bold text-gray-500 mb-3">User Parameter <span className='fs-8'>{"(if any)"}</span></label>
                {userParameters.length > 0 && userParameters.map((x: any, index: number) => (
                    <UserParameter setUserParameters={setUserParameters} userParameters={userParameters} />
                ))}
                <div className='custom-options border rounded border-secondary p-2 text-center'>
                    <button
                        className="border border-1 border-primary btn btn-light-primary m-1 p-0 rounded-circle"
                        data-tooltip="Add Parameters"
                        onClick={() => setUserParameters([])}
                    >
                        <i className="fa-solid fa-plus p-0 m-3"></i>
                    </button>
                </div>
            </div>

            {/* <SingleChoiceComponent
                targetComponent={targetComponent}
                customeMessageIsValid={customeMessageIsValid}
                setIsValueChanged={setIsValueChanged}
                setCustomeMessageIsValid={setCustomeMessageIsValid}
                botIsUpdated={botIsUpdated}
            /> */}
        </div>
    )
}
