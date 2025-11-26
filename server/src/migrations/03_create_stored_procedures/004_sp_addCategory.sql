CREATE OR ALTER PROCEDURE AddCategory
    @Name NVARCHAR(100),
    @Description NVARCHAR(255)
AS
BEGIN
    INSERT INTO Categories (Name, Description)
    VALUES (@Name, @Description);
END;