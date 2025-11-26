IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'ProductImages' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE ProductImages (
            ImagePublicId NVARCHAR(255) NOT NULL PRIMARY KEY REFERENCES Images(PublicId) ON DELETE CASCADE,
            ProductId INT NOT NULL FOREIGN KEY REFERENCES Products(Id) ON DELETE NO ACTION,
        );
    END;