CREATE OR ALTER PROCEDURE AddDeliveredOrder
    @OrderId INT,
    @DeliveryProviderId INT,
    @ExpectedDeliveryDate DATE,
    @Fee INT
AS
BEGIN
    INSERT INTO DeliveredOrders (OrderId, DeliveryProviderId, ExpectedDeliveryDate, Fee)
    VALUES (@OrderId, @DeliveryProviderId, @ExpectedDeliveryDate, @Fee);
END;