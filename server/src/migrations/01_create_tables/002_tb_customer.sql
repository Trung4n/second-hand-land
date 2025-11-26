IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Customers' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Customers (
            UserId INT NOT NULL PRIMARY KEY REFERENCES Users(Id) ON DELETE CASCADE,
            Phone NVARCHAR(50) NULL,
            DateOfBirth DATE NULL,
            Gender NVARCHAR(10) NULL CHECK (Gender IN ('male','female')),
        );
    END;