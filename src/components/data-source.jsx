import { useState, useEffect } from 'react';
import React from 'react';

export const DataSource = ({getData = async()=>{}, resourceName, children}) => {
    const [resource, setResource] = useState(null);

    useEffect(() => {
        (async () => {
            const response = await getData();
            setResource(response);
        })();
    }, [getData]);

    return (
        <>
        {React.Children.map(children, (child) => {
            return React.isValidElement(child) ? React.cloneElement(child, {[resourceName]: resource}) : child;
        })}
        </>
    )
}