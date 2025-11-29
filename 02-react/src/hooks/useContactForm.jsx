import { useEffect, useState } from "react";

export const useContactForm = () => {
    const [ values, setValues ] = useState({
        nombre: "",
        email: "",
        mensaje: "",
    });

    const [errores, setErrores] = useState({});
    const [enviado, setEnviado] = useState(false);
    const [loading, setLoading] = useState(false);
    
    // Validación básica
    const validar = () => {
        const newErrors = {};

        if(!values.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
        if(!values.email.trim()) newErrors.email = "El email es obligatorio";
        else if (!/\S+@\S+\.\S+/.test(values.email))
            newErrors.email = "Correo no válido.";



        setErrores(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Manejar Cambios
    const handleCambios = (e) => {
        const { name, value } = e.target;
        console.log(e.target.value);  // ← muestra lo que escribes

        setValues((prev) => ({ ...prev, [name]: value}))  
        
        // Limpiar error del campo
        setErrores((prev) => ({ ...prev, [name]: "" }));
    };    

    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();   // ✔ CORREGIDO
        setEnviado(false);

        if(!validar()) return;

        setLoading(true);

        // Simulación de envío
        await new Promise((res) => setTimeout(res, 1200));

        setEnviado(true);
        setValues({ nombre: "", email: "", mensaje: "" });
        setLoading(false);
    };

    useEffect(() => {
        if (enviado) {
            const timer = setTimeout(() => {
                setEnviado(false);
            }, 7000);
            return () => clearTimeout(timer);
        }
    }, [enviado]);

    return {
        values,
        errores,
        enviado,
        loading,
        handleCambios,
        handleSubmit,

    };
};