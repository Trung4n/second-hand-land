IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'Follows' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE Follows (
        FollowerId INT NOT NULL,
        FollowedId INT NOT NULL,

        CONSTRAINT PK_Follows PRIMARY KEY (FollowerId, FollowedId),

        CONSTRAINT FK_Follows_Follower FOREIGN KEY (FollowerId) 
            REFERENCES Customers(UserId) ON DELETE CASCADE,

        CONSTRAINT FK_Follows_Followed FOREIGN KEY (FollowedId) 
            REFERENCES Customers(UserId) ON DELETE NO ACTION
    );
END;
