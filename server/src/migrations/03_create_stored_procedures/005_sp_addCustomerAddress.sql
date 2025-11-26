CREATE OR ALTER PROCEDURE AddCustomerAddress
    @UserId INT,
    @Address NVARCHAR(255),
    @IsDefault BIT
AS
BEGIN
    INSERT INTO CustomerAddresses (UserId, Address, IsDefault)
    VALUES (@UserId, @Address, @IsDefault);
END;