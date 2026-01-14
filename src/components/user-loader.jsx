import { useState, useEffect } from 'react';
import axios from 'axios';
import React from 'react';

export const UserLoader = ({userId, children}) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        (async () => {
            const response = await axios.get(`http://localhost:3001/users/${userId}`);
            console.log(response.data);
            setUser(response.data);
        })();
    }, [userId]);

    return (
        <>
        {React.Children.map(children, (child) => {
            return React.isValidElement(child) ? React.cloneElement(child, {user}) : child;
        })}
        </>
    )
}