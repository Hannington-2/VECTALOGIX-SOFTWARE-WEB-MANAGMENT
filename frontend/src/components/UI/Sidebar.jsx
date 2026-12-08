// import React from 'react';
import React, { useState } from 'react';
import { Cloudinary } from '@cloudinary/url-gen';
import { auto } from '@cloudinary/url-gen/actions/resize';
import { autoGravity } from '@cloudinary/url-gen/qualifiers/gravity';
import { AdvancedImage } from '@cloudinary/react';
import {SidebarData}  from '../data/sidebar.js';


const Sidebar = () => {
  const cld = new Cloudinary({ cloud: { cloudName: 'xgf9yuyq' } });
  
  // Use this sample image or upload your own via the Media Library
  const img = cld
        .image('cld-sample-5')
        .format('auto') 
        
        .quality('auto')
        .resize(auto().gravity(autoGravity()).width(500).height(500)); 

     
  return (

    
      <section>
        <div className="sideLogo">
            <AdvancedImage cldImg={img}/>
        </div>
        <ul>
            {SidebarData.map((Section, index) =>
            (
                <li key={index}>{Section.label}</li>
            )

            )}
        </ul>
      </section>

  );
}

export default Sidebar;
