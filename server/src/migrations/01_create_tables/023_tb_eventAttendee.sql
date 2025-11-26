IF NOT EXISTS(SELECT * FROM sys.tables WHERE name = 'EventAttendees' AND schema_id = SCHEMA_ID('dbo'))
    BEGIN
        CREATE TABLE EventAttendees (
            EventId INT NOT NULL,
            CustomerId INT NOT NULL,

            CONSTRAINT PK_EventAttendees PRIMARY KEY (EventId, CustomerId),
            CONSTRAINT FK_EventAttendees_Events FOREIGN KEY (EventId) REFERENCES Events(Id) ON DELETE CASCADE,
            CONSTRAINT FK_EventAttendees_Customers FOREIGN KEY (CustomerId) REFERENCES Customers(UserId) ON DELETE NO ACTION
        );
    END;