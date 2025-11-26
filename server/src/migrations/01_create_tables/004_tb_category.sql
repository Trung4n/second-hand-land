IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Categories' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Categories (
            Id INT IDENTITY(1,1) PRIMARY KEY,
            Name NVARCHAR(100) NOT NULL UNIQUE,
            Description NVARCHAR(255),
            ImagePublicId NVARCHAR(255) FOREIGN KEY REFERENCES Images(PublicId) ON DELETE SET NULL
        );
    END;