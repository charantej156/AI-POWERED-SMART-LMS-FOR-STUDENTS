import mysql.connector
from getpass import getpass

# Prompt for MySQL password
mysql_password = getpass("Enter MySQL root password (press Enter if no password): ")

try:
    # Connect to MySQL
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password=mysql_password,
        database="lms_db"
    )

    cursor = conn.cursor()

    try:
        # Insert instructor user
        cursor.execute("""
            INSERT INTO users (username, password, email, full_name, created_at, updated_at)
            VALUES (%s, %s, %s, %s, NOW(), NOW())
        """, ('instructor1', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 
              'instructor@lms.com', 'Test Instructor'))
        
        user_id = cursor.lastrowid
        
        # Get INSTRUCTOR role ID
        cursor.execute("SELECT id FROM roles WHERE name = 'ROLE_INSTRUCTOR'")
        result = cursor.fetchone()
        if not result:
            print("❌ Error: INSTRUCTOR role not found in database!")
            print("   Creating INSTRUCTOR role...")
            cursor.execute("INSERT INTO roles (name) VALUES ('ROLE_INSTRUCTOR')")
            role_id = cursor.lastrowid
        else:
            role_id = result[0]
        
        # Assign role to user
        cursor.execute("""
            INSERT INTO user_roles (user_id, role_id)
            VALUES (%s, %s)
        """, (user_id, role_id))
        
        conn.commit()
        print(f"✅ Instructor account created successfully!")
        print(f"   Username: instructor1")
        print(f"   Password: password123")
        print(f"   User ID: {user_id}")
        print(f"   Role ID: {role_id}")
        
    except mysql.connector.IntegrityError as e:
        if "Duplicate entry" in str(e):
            print(f"❌ Error: The instructor1 user already exists.")
            print(f"   Try logging in with: username=instructor1, password=password123")
        else:
            print(f"❌ Error: {e}")
    except Exception as e:
        print(f"❌ Error: {e}")
    finally:
        cursor.close()
        conn.close()

except mysql.connector.Error as e:
    print(f"❌ MySQL Connection Error: {e}")
    print("   Please check your MySQL credentials and try again.")
