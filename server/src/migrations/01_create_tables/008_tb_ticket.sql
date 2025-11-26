IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Tickets' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Tickets (
            Id INT NOT NULL PRIMARY KEY IDENTITY(1,1),
            CustomerId INT NOT NULL FOREIGN KEY REFERENCES Customers(UserId),
            AdminId INT NULL FOREIGN KEY REFERENCES Admins(UserId),
            Description NVARCHAR(1000) NOT NULL,
            CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
            Result NVARCHAR(1000) NULL,
            ResolvedAt DATETIME NULL
        );
    END;