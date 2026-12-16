import os
import pyodbc

# 1. Obtenemos la lista de drivers instalados
drivers_disponibles = pyodbc.drivers()

# 2. Seleccionamos automáticamente el driver correcto para SQL Server
driver_a_usar = "SQL Server"

if "ODBC Driver 18 for SQL Server" in drivers_disponibles:
    driver_a_usar = "ODBC Driver 18 for SQL Server"
elif "ODBC Driver 17 for SQL Server" in drivers_disponibles:
    driver_a_usar = "ODBC Driver 17 for SQL Server"

# 3. Variables de entorno (en Render) o valores locales por defecto (en tu PC)
DB_SERVER = os.getenv("DB_SERVER", "MIGUELMT")
DB_NAME = os.getenv("DB_NAME", "mecanico_db")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")

if DB_USER and DB_PASSWORD:
    # Conexión remota hacia Somee.com (Linux / Render)
    CONNECTION_STRING = (
        f"DRIVER={{{driver_a_usar}}};"
        f"SERVER={DB_SERVER};"
        f"DATABASE={DB_NAME};"
        f"UID={DB_USER};"
        f"PWD={DB_PASSWORD};"
        "Encrypt=yes;"
        "TrustServerCertificate=yes;"
    )
else:
    # Conexión local en Windows
    CONNECTION_STRING = (
        f"DRIVER={{{driver_a_usar}}};"
        f"SERVER={DB_SERVER};"
        f"DATABASE={DB_NAME};"
        "Trusted_Connection=yes;"
        "TrustServerCertificate=yes;"
    )


def get_db_connection():
    """Abre y retorna una conexion con SQL Server."""
    try:
        conn = pyodbc.connect(CONNECTION_STRING)
        return conn
    except Exception as e:
        print(f"[ERROR DETALLADO]: {e}")
        raise e


if __name__ == "__main__":
    print(f"-> Driver detectado: '{driver_a_usar}'")
    try:
        conexion = get_db_connection()
        print(f"[OK] Conexion exitosa a la base de datos {DB_NAME}!")
        conexion.close()
    except Exception as e:
        print(e)