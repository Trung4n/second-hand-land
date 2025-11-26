IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'ValidatedProducts' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE ValidatedProducts (
            ProductId INT NOT NULL PRIMARY KEY REFERENCES Products(Id) ON DELETE CASCADE,
            ValidatedBy INT NOT NULL FOREIGN KEY REFERENCES Admins(UserId) ON DELETE NO ACTION,
            ValidatedAt DATETIME NOT NULL DEFAULT GETDATE()
        );
    END;