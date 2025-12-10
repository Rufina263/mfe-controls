import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faMoon, faSun} from "@fortawesome/free-solid-svg-icons";
import "./ThemeSelect.css";

export default function ThemeSelect({ value, onChange }){
    return (
        <div className="theme-toggle-container">
            <button
                onClick={() =>
                    onChange((prev) => (prev === "light" ? "dark" : "light"))
                }
                className="theme-toggle-btn"
            >
                <FontAwesomeIcon 
                    icon={value === "dark" ? faMoon : faSun} 
                    className="theme-icon"
                />
            </button>
        </div>
    );
}