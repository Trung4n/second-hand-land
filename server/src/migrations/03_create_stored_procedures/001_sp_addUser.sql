CREATE OR ALTER PROCEDURE AddUser
    @Mail NVARCHAR(255),
    @FirstName NVARCHAR(100),
    @LastName NVARCHAR(100),
    @Password NVARCHAR(255),
    @Status NVARCHAR(20),
    @Role NVARCHAR(20)

AS
BEGIN
    INSERT INTO Users (Mail, FirstName, LastName, Password, Status, Role)
    VALUES (@Mail, @FirstName, @LastName, @Password, @Status, @Role);
    SELECT SCOPE_IDENTITY() AS Id;
END;