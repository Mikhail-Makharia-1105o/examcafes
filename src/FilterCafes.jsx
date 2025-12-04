import React, { useState, useEffect } from 'react';

export default FilterCafes = () => {
    return (
        <div className='controls'>
            <select name='subway' id='subway'>
                <option value='ALL'>Все</option>
            </select>
        </div>
    )
}