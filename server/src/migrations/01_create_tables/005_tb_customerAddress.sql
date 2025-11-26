IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'CustomerAddresses' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE CustomerAddresses (
            UserId INT NOT NULL,
            Address NVARCHAR(255) NOT NULL,
            IsDefault BIT DEFAULT 0,

            CONSTRAINT FK_CustomerAddresses_User 
                FOREIGN KEY (UserId) REFERENCES Users(Id) ON DELETE CASCADE,

            CONSTRAINT PK_CustomerAddresses PRIMARY KEY (UserId, Address)
        );
    END;