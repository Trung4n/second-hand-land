import { getPool } from "../config/database.js";

const pool = getPool();
const initUserTable = async () => {
  await pool.request().query(`
    IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Users' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE dbo.Users (
            Id INT IDENTITY(1,1) PRIMARY KEY,
            Mail NVARCHAR(255) NOT NULL UNIQUE,
            FirstName NVARCHAR(100),
            LastName NVARCHAR(100),
            Password NVARCHAR(255) NOT NULL,
            Status NVARCHAR(20) DEFAULT 'active' CHECK (Status IN ('active', 'inactive')),
            Role NVARCHAR(20) DEFAULT 'customer' CHECK (Role IN ('customer', 'admin')),
            FailedLoginAttempts INT DEFAULT 0,
            AvatarPublicId NVARCHAR(255),
            CreatedAt DATETIME DEFAULT GETDATE(),
            UpdatedAt DATETIME DEFAULT GETDATE()
        );
    END;
    `);

  await pool.request().query(`
    CREATE OR ALTER TRIGGER trg_HashPassword
    ON dbo.Users
    AFTER INSERT, UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;

        UPDATE u
        SET u.Password = HASHBYTES('SHA2_256', i.Password)
        FROM dbo.Users u
        INNER JOIN inserted i ON u.Id = i.Id
        WHERE i.Password IS NOT NULL;
    END;
    `);
};

export default initUserTable;
