import { getPrisma } from "../../lib/prisma";

export async function POST(request: Request) {
  let data: unknown;
  try {
    data = await request.json();
  } catch {
    return Response.json({ message: "El cuerpo de la solicitud debe ser JSON válido." }, { status: 400 });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return Response.json({ message: "Los datos de la solicitud no son válidos." }, { status: 400 });
  }

  const fields = data as Record<string, unknown>;
  const requiredText = (key: string, max: number) =>
    typeof fields[key] === "string" && fields[key].trim().length > 0 && fields[key].length <= max;

  if (
    !requiredText("name", 100) ||
    !requiredText("email", 254) ||
    !requiredText("location", 200) ||
    !requiredText("crop", 100) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(fields.email).trim())
  ) {
    return Response.json({ message: "Completa todos los campos e incluye un correo electrónico válido." }, { status: 400 });
  }

  const hectares = typeof fields.hectares === "string" || typeof fields.hectares === "number"
    ? Number(fields.hectares) : NaN;
  if (!Number.isFinite(hectares) || hectares < 0.01 || hectares > 1000000) {
    return Response.json({ message: "El área debe estar entre 0,01 y 1.000.000 de hectáreas." }, { status: 400 });
  }

  try {
    await getPrisma().quote.create({
      data: {
        name: (fields.name as string).trim(),
        email: (fields.email as string).trim(),
        location: (fields.location as string).trim(),
        crop: (fields.crop as string).trim(),
        hectares,
      },
    });
    return Response.json({ message: "Tu solicitud de cotización se guardó correctamente." }, { status: 201 });
  } catch {
    return Response.json({ message: "No fue posible guardar tu solicitud. Inténtalo de nuevo más tarde." }, { status: 503 });
  }
}
