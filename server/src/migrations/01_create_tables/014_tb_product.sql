IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Products' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Products (
            Id INT IDENTITY(1,1) PRIMARY KEY,
            CreatedBy INT NOT NULL FOREIGN KEY REFERENCES Customers(UserId) ON DELETE CASCADE,
            CategoryId INT NOT NULL FOREIGN KEY REFERENCES Categories(Id) ON DELETE CASCADE,
            OrderId INT NOT NULL FOREIGN KEY REFERENCES Orders(Id) ON DELETE CASCADE,
            Name NVARCHAR(255) NOT NULL,
            Price INT NOT NULL CHECK (Price >= 0),
            SalePrice INT NULL,
            Description NVARCHAR(2000) NULL,
            Status NVARCHAR(50) DEFAULT 'active' CHECK (Status IN ('active', 'sold', 'pending', 'rejected', 'deleted'))
        );
        ALTER TABLE Products
            ADD CONSTRAINT CHK_SalePrice CHECK (SalePrice IS NULL OR SalePrice < Price AND SalePrice >= 0);
    END;