IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Users' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Users (
            Id INT IDENTITY(1,1) PRIMARY KEY,
            Mail NVARCHAR(255) NOT NULL UNIQUE,
            FirstName NVARCHAR(100),
            LastName NVARCHAR(100),
            Password NVARCHAR(255) NOT NULL,
            Status NVARCHAR(20) DEFAULT 'active' CHECK (Status IN ('active', 'inactive')),
            Role NVARCHAR(20) DEFAULT 'customer' CHECK (Role IN ('customer', 'admin')),
            FailedLoginAttempts INT DEFAULT 0,
            AvatarPublicId NVARCHAR(255) FOREIGN KEY REFERENCES Images(PublicId) ON DELETE SET NULL,
            CreatedAt DATETIME DEFAULT GETDATE(),
            UpdatedAt DATETIME DEFAULT GETDATE()
        );
    END;

