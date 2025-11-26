IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Images' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Images (
            PublicId NVARCHAR(255) NOT NULL PRIMARY KEY,
            UploadedBy INT NOT NULL FOREIGN KEY REFERENCES Users(Id) ON DELETE CASCADE,
            UploadedAt DATETIME NOT NULL DEFAULT GETDATE()
        );
    END;