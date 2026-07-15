from sqlalchemy import create_engine

DATABASE_URL = "postgresql://postgres:1234@localhost:5432/ai_crm"

try:
    engine = create_engine(DATABASE_URL)
    connection = engine.connect()
    print("✅ Connected successfully!")
    connection.close()
except Exception as e:
    print("❌ Error:")
    print(e)