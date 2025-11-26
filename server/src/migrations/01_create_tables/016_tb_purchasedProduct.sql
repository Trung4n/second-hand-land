IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'PurchasedProducts' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE PurchasedProducts (
            ProductId INT NOT NULL PRIMARY KEY REFERENCES Products(Id) ON DELETE CASCADE,
            PurchasedBy INT NOT NULL FOREIGN KEY REFERENCES Customers(UserId) ON DELETE NO ACTION,
            PurchasedAt DATETIME NOT NULL DEFAULT GETDATE()
        );
    END;