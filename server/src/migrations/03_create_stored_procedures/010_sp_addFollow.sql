CREATE OR ALTER PROCEDURE AddFollow
    @FollowerId INT, 
    @FollowedId INT
AS
BEGIN
    INSERT INTO Follows (FollowerId, FollowedId)
    VALUES (@FollowerId, @FollowedId);
END;