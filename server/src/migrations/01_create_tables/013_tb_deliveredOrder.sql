IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'DeliveredOrders' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE DeliveredOrders (
            OrderId INT NOT NULL PRIMARY KEY REFERENCES Orders(Id) ON DELETE CASCADE,
            DeliveryProviderId INT NOT NULL FOREIGN KEY REFERENCES DeliveryProviders(Id) ON DELETE CASCADE,
            ExpectedDeliveryDate DATE NOT NULL,
            ActualDeliveryDate DATE NULL,
            Fee INT NOT NULL DEFAULT 0 CHECK (Fee >= 0)
        );
    END;