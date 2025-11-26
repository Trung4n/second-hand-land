CREATE OR ALTER PROCEDURE AddAdmin
    @UserId INT
AS
BEGIN
    INSERT INTO Admins (UserId)
    VALUES (@UserId);
END;