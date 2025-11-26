CREATE OR ALTER PROCEDURE AddCustomer
    @UserId INT,
    @Phone NVARCHAR(50),
    @DateOfBirth DATE,
    @Gender NVARCHAR(10)

AS
BEGIN
    INSERT INTO Customers (UserId, Phone, DateOfBirth, Gender)
    VALUES (@UserId, @Phone, @DateOfBirth, @Gender);
END;