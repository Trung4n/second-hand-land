IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Events' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Events (
            Id INT IDENTITY(1,1) PRIMARY KEY,
            CreatedBy INT NOT NULL FOREIGN KEY REFERENCES Admins(UserId) ON DELETE CASCADE,
            Status NVARCHAR(50) NOT NULL DEFAULT 'upcoming' CHECK (Status IN ('upcoming', 'ongoing', 'ended', 'inactive')),
            Name NVARCHAR(255) NOT NULL,
            Description NVARCHAR(2000) NOT NULL,
            ImagePublicId NVARCHAR(255) FOREIGN KEY REFERENCES Images(PublicId) ON DELETE SET NULL,
            StartDate DATETIME NOT NULL,
            EndDate DATETIME NOT NULL
        );
    END;