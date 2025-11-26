IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'DeliveryProviders' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE DeliveryProviders (
            Id INT NOT NULL PRIMARY KEY IDENTITY(1,1),
            Name NVARCHAR(100) NOT NULL UNIQUE,
        );
    END;