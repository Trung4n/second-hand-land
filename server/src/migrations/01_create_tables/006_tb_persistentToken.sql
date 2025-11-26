IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'PersistentTokens' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE PersistentTokens (
            Id UNIQUEIDENTIFIER NOT NULL DEFAULT NEWID() PRIMARY KEY,
            UserId INT NOT NULL FOREIGN KEY REFERENCES Users(Id) ON DELETE CASCADE,
            CreationTime DATETIME DEFAULT GETDATE(),
            ExpirationTime DATETIME NOT NULL,
        );
    END;