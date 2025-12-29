import mysql.connector

# Database connection
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="NewPass#123",
    database="lmsdb"
)

cursor = conn.cursor()

# Read and execute schema SQL
print("Loading schema...")
with open('sql/V1__init_schema.sql', 'r') as f:
    schema_sql = f.read()
    # Split by semicolon and execute each statement
    for statement in schema_sql.split(';'):
        if statement.strip():
            try:
                cursor.execute(statement)
            except mysql.connector.Error as err:
                # Table might already exist, that's okay
                print(f"Note: {err}")

print("Loading seed data...")
with open('sql/V2__seed_data.sql', 'r') as f:
    seed_sql = f.read()
    for statement in seed_sql.split(';'):
        if statement.strip():
            try:
                cursor.execute(statement)
            except mysql.connector.Error as err:
                print(f"Error: {err}")

conn.commit()

# Verify data was loaded
cursor.execute("SELECT COUNT(*) FROM users")
user_count = cursor.fetchone()[0]
print(f"\nUsers loaded: {user_count}")

cursor.execute("SELECT COUNT(*) FROM roles")
role_count = cursor.fetchone()[0]
print(f"Roles loaded: {role_count}")

cursor.execute("SELECT username, email FROM users")
users = cursor.fetchall()
print("\nUsers in database:")
for user in users:
    print(f"  - {user[0]} ({user[1]})")

cursor.close()
conn.close()

print("\nSeed data loaded successfully!")
