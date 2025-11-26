CREATE OR ALTER TRIGGER trg_HashPassword
    ON Users
    AFTER INSERT, UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;

        UPDATE u
        SET u.Password = HASHBYTES('SHA2_256', i.Password)
        FROM Users u
        INNER JOIN inserted i ON u.Id = i.Id
        WHERE i.Password IS NOT NULL;
    END;