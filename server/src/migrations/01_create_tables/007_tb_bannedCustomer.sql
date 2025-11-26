IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'BannedCustomers' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE BannedCustomers (
            CustomerId INT NOT NULL PRIMARY KEY REFERENCES Customers(UserId) ON DELETE CASCADE,
            AdminId INT NOT NULL FOREIGN KEY REFERENCES Admins(UserId),
            Reason NVARCHAR(255) NOT NULL,
            BannedAt DATETIME NOT NULL DEFAULT GETDATE(),
        );
    END;