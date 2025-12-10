import React, {useState, useEffect} from 'react';
import SourceSelect from './SourceSelect';
import ThemeSelect from './ThemeSelect';


export default function Controls(){
    const [source, setSource] = useState('quotes');
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        window.dispatchEvent(new CustomEvent('mfe:theme:changed', { detail: { theme } }));
    }, [theme]);

    useEffect(() => {
        window.dispatchEvent(new CustomEvent('mfe:source:changed', { detail: { sourceKey: source } }));
    }, [source]);

    return (
        <>
            <SourceSelect value={source} onChange={setSource} />
            <ThemeSelect value={theme} onChange={setTheme} />
        </>
    );
}