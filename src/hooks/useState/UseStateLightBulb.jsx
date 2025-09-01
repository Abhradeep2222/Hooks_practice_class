///////////////////////// Turn a light bulb on and off using useState using two images////////////////////////////
import { useState } from "react";

import image from "../../images/pic_bulb_on.jpg" 
import image1 from "../../images/pic_bulb_off.jpg"


export default function UseStateLightBulb() {

    const [isOn, setIsOn] = useState(true); // innitial value using useState---->true [isOn is  (state) retrun a variable , setIsOn is (setState) function name, setIsOn is used to update the value of isOn ]

    console.log(isOn);


    const toggleBulbLight = () => {
        setIsOn(!isOn);
    };

    return (
        <>
            <div>
                <img src={isOn ? image : image1} alt="Light Bulbs" onClick={toggleBulbLight}
                style={{ cursor: 'pointer', width: '100px', height: '150px' }} />
            </div>
        </>
    );
}
























