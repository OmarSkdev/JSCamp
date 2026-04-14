import * as z from "zod";

const TrabajoSchema = z.object({
    
    titulo: z.string({
        error: 'El título es obligatorio',
        })
        .min(3, { error: 'El título debe tener al menos 3 caracteres' })
        .max(100, { error: 'El título no puede tener más de 100 caracteres' }),
        empresa: z.string(),
        ubicacion: z.string(),
        descripcion: z.string().optional(),
        data: z.object({
            technology: z.array(z.string()),
            modalidad: z.string(),
            nivel: z.string(),
        }),
    })

export function validateTrabajo(input) {
    return TrabajoSchema.safeParse(input);
}

export function validatePartialTrabajo(input) {
    return TrabajoSchema.partial().safeParse(input);
}