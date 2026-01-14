import { useState, useEffect } from 'react';
import axios from 'axios';
import React from 'react';

export const CurrentUserLoader = ({children}) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        (async () => {
            const response = await axios.get('http://localhost:3001/current-user');
            console.log(response.data);
            setUser(response.data);
        })();
    }, []);

    return (
        <>
        {React.Children.map(children, (child) => {
            return React.isValidElement(child) ? React.cloneElement(child, {user}) : child;
        })}
        </>
    )
}