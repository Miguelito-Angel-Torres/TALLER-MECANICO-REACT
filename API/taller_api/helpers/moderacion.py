import unicodedata

def limpiar_texto(texto: str) -> str:
    texto = (texto or "").lower()
    return "".join(
        c for c in unicodedata.normalize("NFD", texto)
        if unicodedata.category(c) != "Mn"
    )

def evaluar_auto_publicacion(calificacion: int, comentario: str) -> int:
    # 1. Debe tener 4 o 5 estrellas
    if (calificacion or 0) < 4:
        return 0

    texto = limpiar_texto(comentario)
    if not texto.strip():
        return 0

    # 2. Bloquear enlaces o palabras negativas/conflictivas
    palabras_prohibidas = [
        "http", "www", ".com", "malo", "mala", "pesimo", "estafa",
        "robo", "ladron", "caro", "demora", "tarde", "nunca",
        "no recomiendo", "horrible", "basura", "mierda", "carajo"
    ]
    if any(palabra in texto for palabra in palabras_prohibidas):
        return 0    

    # 3. Verificar al menos una palabra positiva
    palabras_positivas = [
        "excelente", "buen", "buena", "bueno", "genial", "recomendado",
        "recomiendo", "gracias", "confianza", "rapido", "honesto",
        "garantizado", "soluciono", "profesional", "puntual", "impecable",
        "satisfecho", "top", "maestro"
    ]
    return 1 if any(palabra in texto for palabra in palabras_positivas) else 0