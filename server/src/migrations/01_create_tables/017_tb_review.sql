IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Reviews' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Reviews (
            ProductId INT NOT NULL,
            ReviewedBy INT NOT NULL,
            Rating INT NOT NULL CHECK (Rating >= 1 AND Rating <= 5),
            Comment NVARCHAR(1000) NULL,
            ReviewedAt DATETIME NOT NULL DEFAULT GETDATE()

            CONSTRAINT PK_Reviews PRIMARY KEY (ProductId, ReviewedBy),

            CONSTRAINT FK_Reviews_Products FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE CASCADE,
            CONSTRAINT FK_Reviews_Customers FOREIGN KEY (ReviewedBy) REFERENCES Customers(UserId) ON DELETE NO ACTION
        );
    END;