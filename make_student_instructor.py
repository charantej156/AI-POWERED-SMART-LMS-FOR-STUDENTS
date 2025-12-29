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
        # Check if student1 exists
        cursor.execute("SELECT id FROM users WHERE username = 'student1'")
        result = cursor.fetchone()
        
        if not result:
            print("❌ Error: student1 user not found!")
            print("   Please create a student account first.")
        else:
            user_id = result[0]
            
            # Get INSTRUCTOR role ID
            cursor.execute("SELECT id FROM roles WHERE name = 'ROLE_INSTRUCTOR'")
            role_result = cursor.fetchone()
            
            if not role_result:
                print("❌ Error: INSTRUCTOR role not found!")
                print("   Creating INSTRUCTOR role...")
                cursor.execute("INSERT INTO roles (name) VALUES ('ROLE_INSTRUCTOR')")
                role_id = cursor.lastrowid
                conn.commit()
            else:
                role_id = role_result[0]
            
            # Update user role to INSTRUCTOR
            cursor.execute("DELETE FROM user_roles WHERE user_id = %s", (user_id,))
            cursor.execute("INSERT INTO user_roles (user_id, role_id) VALUES (%s, %s)", (user_id, role_id))
            
            conn.commit()
            print(f"✅ Successfully converted student1 to instructor!")
            print(f"   Username: student1")
            print(f"   Password: (your existing password)")
            print(f"   Role: INSTRUCTOR")
            print(f"\n   You can now log in with student1 credentials and upload assessments!")
        
    except Exception as e:
        print(f"❌ Error: {e}")
        conn.rollback()
    finally:
        cursor.close()
        conn.close()

except mysql.connector.Error as e:
    print(f"❌ MySQL Connection Error: {e}")
    print("   Please check your MySQL credentials and try again.")
