import { Children } from "react";
import style from "./badge.module.css"


export const Badge = ({ type, children }) => {
    console.log("type : ", type);
    console.log(style);
    console.log(style[type]);

    const BadgeType = style[type] || style.primary;

    return (
        <span className={`${style.badge} ${BadgeType}`} >
            {children}
        </span>
    )
}