CREATE OR ALTER PROCEDURE AddDeliveryProvider
    @Name NVARCHAR(255)
AS
BEGIN
    INSERT INTO DeliveryProviders (Name)
    VALUES (@Name);
END;