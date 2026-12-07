-- Old claims keep their existing status; no historical reward is inferred or granted again.
ALTER TABLE activity_calendar_daily
 ADD COLUMN reward_option_code varchar(40),
 ADD COLUMN reward_item_code varchar(100),
 ADD COLUMN reward_item_name varchar(255),
 ADD COLUMN reward_quantity integer,
 ADD CONSTRAINT ck_calendar_reward_snapshot CHECK (
   (reward_option_code IS NULL AND reward_item_code IS NULL AND reward_item_name IS NULL AND reward_quantity IS NULL)
   OR (reward_option_code IS NOT NULL AND reward_item_code IS NOT NULL AND reward_item_name IS NOT NULL
       AND reward_quantity IS NOT NULL AND reward_quantity > 0 AND reward_claimed_at IS NOT NULL)
 );
