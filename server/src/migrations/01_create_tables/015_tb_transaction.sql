IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Transactions' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE Transactions (
            Id INT NOT NULL PRIMARY KEY IDENTITY(1,1),
            FromWalletId INT NOT NULL FOREIGN KEY REFERENCES Wallets(Id) ON DELETE CASCADE,
            ToWalletId INT NULL FOREIGN KEY REFERENCES Wallets(Id) ON DELETE NO ACTION,
            Amount INT NOT NULL CHECK (Amount >= 0),
            Type NVARCHAR(50) NOT NULL CHECK (Type IN ('deposit', 'withdrawal', 'refund', 'escrow_lock', 'escrow_release')),
            Status NVARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (Status IN ('pending', 'completed', 'released', 'refunded')),
            CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),
            LockedAt DATETIME NULL,
            ReleasedAt DATETIME NULL,
            Description NVARCHAR(1000) NOT NULL
        );
    END;