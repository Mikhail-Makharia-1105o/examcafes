import React, { useState, useEffect } from 'react';
import cafesData from '../__fixtures__/cafes.js';
import FilterCafes from './FilterCafes.jsx';

export default CafesTable = () => {
  return (
    <div className='cafesTable'>
        <FilterCafes/>
        <ul className='cafesList'></ul>
    </div>
  );
};