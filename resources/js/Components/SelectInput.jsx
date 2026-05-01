import React, { forwardRef, useImperativeHandle, useRef } from 'react'

export default forwardRef(function SelectInput(
    { className = '', isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus() {
            localRef.current.focus();
        },

    }));

    return (
        <select
            type='select'
            className={
                'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm ' +
                className
            }
            {...props}
            ref={localRef}
        >
            {props.children}
        </select>
    )
})
