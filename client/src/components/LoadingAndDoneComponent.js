// LoadingAndDoneComponent.js

import React from 'react';
import { TailSpin } from 'react-loader-spinner';
import { IoCheckmarkDoneSharp } from 'react-icons/io5';

const LoadingAndDoneComponent = ({ fileContent }) => {
    const isLoading = !fileContent;

    return (
        <div className="loading-and-done-component">
            {isLoading ? (
                <TailSpin color="#00BFFF" height={50} width={50} />
            ) : (
                <div>
                    <span>Done! </span>
                    <IoCheckmarkDoneSharp size={30} color="green" />
                </div>
            )}
        </div>
    );
}

export default LoadingAndDoneComponent;
