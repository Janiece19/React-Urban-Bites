import { GiFullPizza } from "react-icons/gi";
import { LuDessert, LuSalad } from "react-icons/lu";
import { MdOutlineFoodBank } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { TiThSmallOutline } from "react-icons/ti";

 const Categories = [

    {
        id:1,
        name:'All',
        icon:<TiThSmallOutline color="#4CAF3B" fontSize={40}/>
    },
    {
        id:2,
        name:'Pizza',
        icon:<GiFullPizza color="#4CAF3B" fontSize={40}/>
    },
    {
        id:3,
        name:'Dessert',
        icon:<LuDessert color="#4CAF3B" fontSize={40}/>
    },
    {
        id:4,
        name:'Pasta',
        icon:<TbSoupFilled color="#4CAF3B" fontSize={40}/>
    },
    {
        id:5,
        name:'Salad',
        icon:<LuSalad color="#4CAF3B" fontSize={40}/>
    },
    {
        id:6,
        name:'Main course',
        icon:<MdOutlineFoodBank color="#4CAF3B" fontSize={40}/>
    },
]

export default Categories;