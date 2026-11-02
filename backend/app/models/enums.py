from enum import StrEnum


class BillingPeriod(StrEnum):
    MONTH = "month"
    YEAR = "year"
    ONE_TIME = "one_time"


class PriceUnit(StrEnum):
    ONE_TIME = "one_time"
    HOUR = "hour"
    MONTH = "month"


class LeadStatus(StrEnum):
    NEW = "new"
    IN_PROGRESS = "in_progress"
    DONE = "done"
    REJECTED = "rejected"


class Language(StrEnum):
    KK = "kk"
    RU = "ru"
