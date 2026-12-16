import pyodbc

# 1. Obtenemos la lista de drivers instalados en tu PC
drivers_disponibles = pyodbc.drivers()

# 2. Seleccionamos automáticamente el driver correcto para SQL Server
driver_a_usar = "SQL Server"  # Driver por defecto en todo Windows

if "ODBC Driver 18 for SQL Server" in drivers_disponibles:
    driver_a_usar = "ODBC Driver 18 for SQL Server"
elif "ODBC Driver 17 for SQL Server" in drivers_disponibles:
    driver_a_usar = "ODBC Driver 17 for SQL Server"

# 3. Cadena de conexión dinámica
CONNECTION_STRING = (
    f"DRIVER={{{driver_a_usar}}};"
    "SERVER=MIGUELMT;"
    "DATABASE=mecanico_db;"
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
    print(f"-> Driver detectado en tu PC: '{driver_a_usar}'")
    try:
        conexion = get_db_connection()
        print("[OK] Conexion exitosa a la base de datos mecanico_db!")
        conexion.close()
    except Exception as e:
        print(e)