CREATE OR ALTER PROCEDURE AddBannedCustomer
    @CustomerId INT,
    @AdminId INT,
    @Reason NVARCHAR(255)
AS
BEGIN
    INSERT INTO BannedCustomers (CustomerId, AdminId, Reason)
    VALUES (@CustomerId, @AdminId, @Reason);
END;