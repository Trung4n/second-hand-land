CREATE OR ALTER PROCEDURE AddTicket
    @CustomerId INT,
    @Description NVARCHAR(1000)
AS
BEGIN
    INSERT INTO Tickets (CustomerId, Description)
    VALUES (@CustomerId, @Description);
END;