CREATE OR ALTER PROCEDURE AddWallet
    @CustomerId INT
AS
BEGIN
    INSERT INTO Wallets (CustomerId)
    VALUES (@CustomerId);
END;