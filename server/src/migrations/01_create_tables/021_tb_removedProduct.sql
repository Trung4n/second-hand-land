IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'RemovedProducts' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE RemovedProducts (
            ProductId INT NOT NULL PRIMARY KEY REFERENCES Products(Id) ON DELETE CASCADE,
            RemovedBy INT NOT NULL FOREIGN KEY REFERENCES Users(Id) ON DELETE NO ACTION,
            RemovedAt DATETIME NOT NULL DEFAULT GETDATE(),
            Reason NVARCHAR(255) NOT NULL,
        );
    END;