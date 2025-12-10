import React from "react";
import Select from "react-select";
import "./SourceSelect.css";

export default function SourceSelect({ value, onChange }) {
    const options = [
        { value: "quotes", label: "Цитаты" },
        { value: "todos", label: "Задачи" }
    ];

    // Кастомные стили для react-select
    const customStyles = {
        control: (provided, state) => ({
            ...provided,
            backgroundColor: "var(--card-bg)",
            borderColor: state.isFocused ? "#4A90E2" : "var(--card-border)",
            boxShadow: state.isFocused ? "0 0 0 2px rgba(74,144,226,0.3)" : "none",
            "&:hover": { borderColor: "#4A90E2" },
            minHeight: "40px",
            borderRadius: 8,
        }),
        singleValue: (provided) => ({
            ...provided,
            color: "var(--text)",
        }),
        placeholder: (provided) => ({
            ...provided,
            color: "var(--text)",
            opacity: 0.7
        }),
        menu: (provided) => ({
            ...provided,
            backgroundColor: "var(--card-bg)",
            color: "var(--text)",
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected
                ? "#4A90E2"
                : state.isFocused
                ? "rgba(74,144,226,0.15)"
                : "var(--card-bg)",
            color: state.isSelected ? "#fff" : "var(--text)",
            cursor: "pointer",
        }),
        dropdownIndicator: (provided) => ({
            ...provided,
            color: "var(--text)",
            padding: 4,
            "&:hover": { color: "#4A90E2" }
        }),
        indicatorSeparator: () => ({ display: "none" }),
    };

    return (
        <div className="source-select-container">
            <Select
                value={options.find(o => o.value === value)}
                onChange={(e) => onChange(e.value)}
                options={options}
                styles={customStyles}
                placeholder="Выберите источник"
            />
        </div>
    );
}
