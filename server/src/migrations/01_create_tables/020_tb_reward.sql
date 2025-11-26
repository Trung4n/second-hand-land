IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Rewards' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Rewards (
            Id INT IDENTITY(1,1) NOT NULL,
            EventId INT NOT NULL,
            CustomerId INT NOT NULL FOREIGN KEY REFERENCES Customers(UserId) ON DELETE CASCADE,
            Type NVARCHAR(50) NOT NULL CHECK (Type IN ('Badge', 'Coupon', 'Points')),
            Status NVARCHAR(20) NOT NULL CHECK (Status IN ('Pending', 'Granted', 'Expired')),
            CreateAt DATETIME NOT NULL DEFAULT GETDATE(),
            ExpireAt DATETIME NULL,

            CONSTRAINT PK_Rewards PRIMARY KEY (Id, EventId),
            CONSTRAINT FK_Rewards_Events FOREIGN KEY (EventId) REFERENCES Events(Id) ON DELETE NO ACTION
        );
    END;