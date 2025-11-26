IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Orders' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Orders (
            Id INT NOT NULL PRIMARY KEY IDENTITY(1,1),
            Status NVARCHAR(50) DEFAULT 'created' CHECK (Status IN ('created', 'confirmed','completed', 'cancelled', 'shipping', 'refunded')),
            PickupAddress NVARCHAR(255) NOT NULL,
            DeliveryAddress NVARCHAR(255) NOT NULL,
            CreatedAt DATETIME DEFAULT GETDATE(),
            CancelledAt DATETIME NULL,
        );
    END;