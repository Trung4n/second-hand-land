CREATE OR ALTER PROCEDURE AddOrder
    @PickupAddress NVARCHAR(255),
    @DeliveryAddress NVARCHAR(255)
AS
BEGIN
    INSERT INTO Orders (PickupAddress, DeliveryAddress)
    VALUES (@PickupAddress, @DeliveryAddress);
END;