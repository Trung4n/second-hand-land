IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Carts' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Carts (
            CustomerId INT NOT NULL,
            ProductId INT NOT NULL,

            CONSTRAINT PK_Carts PRIMARY KEY (CustomerId, ProductId),

            CONSTRAINT FK_Carts_Customers FOREIGN KEY (CustomerId) REFERENCES Customers(UserId) ON DELETE CASCADE,
            CONSTRAINT FK_Carts_Products FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE NO ACTION
        );
    END;