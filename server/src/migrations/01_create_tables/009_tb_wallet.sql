IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Wallets' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Wallets (
            Id INT NOT NULL PRIMARY KEY IDENTITY(1,1),
            CustomerId INT NOT NULL FOREIGN KEY REFERENCES Customers(UserId) ON DELETE CASCADE,
            Balance INT NOT NULL DEFAULT 0 CHECK (Balance >= 0),
        );
    END;