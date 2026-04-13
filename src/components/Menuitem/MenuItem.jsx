import React from 'react';

import './MenuItem.css';

const MenuItem = ({title , price , tag}) => (
  <div className='res__menu'>
    <div className='res__menu-food'>
      <h2>{title}</h2>
      <div className='res__menu-line'></div>
      <h3 className='res__menu-price'>{price}</h3>
    </div>
    <div className='res__menu-tag'>{tag}</div>
  </div>
);

export default MenuItem;
