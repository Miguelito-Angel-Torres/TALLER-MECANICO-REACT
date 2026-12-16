import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv()

GMAIL_REMITENTE = os.getenv("GMAIL_USER")
GMAIL_APP_PASSWORD = os.getenv("GMAIL_APP_PASSWORD")
GMAIL_DESTINO = os.getenv("GMAIL_DESTINO")


def enviar_correo_gmail(nombre: str, telefono: str, mensaje: str):
    try:
        email = EmailMessage()
        email["From"] = GMAIL_REMITENTE
        email["To"] = GMAIL_DESTINO
        email["Subject"] = f"Nueva consulta web - {nombre}"

        cuerpo = (
            f"Has recibido una nueva solicitud desde la página web:\n\n"
            f"Nombre: {nombre}\n"
            f"Teléfono / WhatsApp: {telefono}\n"
            f"Descripción:\n{mensaje}\n"
        )
        email.set_content(cuerpo)

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
            smtp.login(GMAIL_REMITENTE, GMAIL_APP_PASSWORD)
            smtp.send_message(email)
    except Exception as e:
        print(f"Error al enviar correo a Gmail: {e}")