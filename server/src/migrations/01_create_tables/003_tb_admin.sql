IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Admins' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Admins (
        UserId INT NOT NULL PRIMARY KEY REFERENCES Users(Id) ON DELETE CASCADE,
        );
    END;