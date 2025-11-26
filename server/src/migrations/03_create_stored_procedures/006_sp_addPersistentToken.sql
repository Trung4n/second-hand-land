CREATE OR ALTER PROCEDURE AddPersistentToken
    @UserId INT,
    @ExpirationTime DATETIME
AS
BEGIN
    INSERT INTO PersistentTokens (UserId, ExpirationTime)
    VALUES (@UserId, @ExpirationTime);
END;