import { useContactForm } from "../src/hooks/useContactForm"
export function Contact() {
    const {
        values,
        errores,
        enviado,
        loading,
        handleCambios,
        handleSubmit,
    } = useContactForm();
    
    return (
        <div style={{ textAlign: "center" }}>
            <h1 id="titulo_contacto">📧 Contacto</h1>
            
            <form onSubmit={handleSubmit} >
                <div >
                    <label>Nombre</label>
                    <input
                     type="text"
                     name="nombre"
                     value={values.nombre}
                     onChange={handleCambios}
                    />
                    
                {errores.nombre && <span style={{ color: "red" }}>{errores.nombre}</span>}    
                </div>
                <div>
                <label>Correo</label>
                <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleCambios}
                    placeholder="correo@example.com"
                />
                {errores.email && <span style={{ color: "red"}}>{errores.email}</span>}
                </div>
                <button type="submit" disabled={loading}>
                        { loading ?  <span className="enviando">"ENVIANDO..." </span> : "ENVIAR"}
                </button>
                {enviado && (
                    <p>Mensaje enviado correctamente!</p>
                )}
            </form>

        </div>
    )
}