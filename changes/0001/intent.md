# World clock showing current time in three cities

## Problem
People who coordinate across time zones need a quick and straightforward way to check the current local time in multiple regions without having to search or calculate offsets manually. The project currently provides only a placeholder page and cannot display current times.

## Outcome
Users see a web page that clearly displays the current local time for three distinct cities in different time zones. The display updates regularly so that the times stay accurate, and automated tests verify that the clock display works as expected.

## Assumptions
Three representative cities across different time zones (such as New York, London, and Tokyo) are shown by default without requiring user setup.

## Out of scope
- Searching for or adding arbitrary custom cities or time zones.
- Alarms, stopwatches, countdown timers, or meeting planners.
- User accounts, preferences persistence, or backend database storage.
- Historical date and time calculations.

## Criteria
- A user opens the page and sees three clearly labeled cities with their current local times.
- The displayed time for each city correctly reflects the current time in that city's time zone.
- The displayed times update continuously while the page remains open.
- Automated tests run and verify that the clock logic and presentation work as expected.
