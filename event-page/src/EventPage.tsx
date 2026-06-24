import { useState } from 'react';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Box,
  Button,
  Card,
  CardBody,
  Divider,
  Heading,
  Indicator,
  Link,
  Text,
  CalendarIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  FigmaIcon,
  MapPinIcon,
  RazorpayIcon,
  ShareIcon,
  TicketIcon,
} from '@razorpay/blade/components';

/* ------------------------------------------------------------------ *
 * Data model
 *
 * The page is fully data-driven so it can be reused for any event by
 * passing a different `event` object. Nothing about the layout is
 * hard-coded to this meetup, and every visual value comes from a Blade
 * token, which keeps the component theme-agnostic.
 * ------------------------------------------------------------------ */

type AvatarColor = 'primary' | 'information' | 'negative' | 'neutral' | 'notice' | 'positive';

type Person = {
  name: string;
  color: AvatarColor;
};

type ScheduleItem = {
  time: string;
  title: string;
};

export type EventData = {
  title: string;
  coverHeadline: string;
  coverSubtitle: string;
  month: string;
  day: string;
  dateLabel: string;
  timeLabel: string;
  venueName: string;
  venueArea: string;
  mapUrl: string;
  rsvpStatus: string;
  presenter: {
    name: string;
    blurb: string;
  };
  hosts: Person[];
  goingCount: number;
  goingAvatars: Person[];
  goingSummary: string;
  about: {
    heading: string;
    paragraphs: string[];
    disclaimer: string;
  };
  schedule: ScheduleItem[];
  calendar: {
    uid: string;
    startUtc: string; // YYYYMMDDTHHMMSSZ
    endUtc: string;
    description: string;
  };
};

const meetup: EventData = {
  title: 'AI x Design Meetup @Razorpay',
  coverHeadline: 'AI × Design Meetup',
  coverSubtitle: '& watch together',
  month: 'JUN',
  day: '24',
  dateLabel: 'Wednesday, June 24',
  timeLabel: '7:30 PM – 11:00 PM',
  venueName: 'Razorpay (Arena Office)',
  venueArea: 'Koramangala, Bengaluru, Karnataka',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=12.9372847%2C77.6099462',
  rsvpStatus: "You're In",
  presenter: {
    name: 'Razorpay Edge — AI Builders',
    blurb:
      'Razorpay Edge is a curated community for product managers, builders, and designers shaping the future of AI. We bring together people building real-world AI products.',
  },
  hosts: [
    { name: 'Saurabh Soni', color: 'primary' },
    { name: 'Premika Manikandan', color: 'notice' },
    { name: 'Ankit Punia', color: 'positive' },
  ],
  goingCount: 64,
  goingAvatars: [
    { name: 'Ashutosh Jha', color: 'information' },
    { name: 'Ankit Gupta', color: 'primary' },
    { name: 'Riya Sharma', color: 'positive' },
    { name: 'Dev Mehta', color: 'notice' },
    { name: 'Kavya Rao', color: 'negative' },
    { name: 'Neha Singh', color: 'information' },
  ],
  goingSummary: 'Ashutosh Jha, S Ankit Gupta and 62 others',
  about: {
    heading: 'Inviting designers and builders at the cutting edge of AI!',
    paragraphs: [
      "We're bringing together a curated group of Bangalore's most AI-forward designers, design engineers and builders for an evening of honest conversations, shared stories, some food, and a live watch party for one of the biggest design events of the year, Figma Config 2026.",
      'This is not a panel. Just a room full of people who are actually building. Expect thoughtful conversations, shared learnings and the opportunity to meet others building at the intersection of AI and product design.',
    ],
    disclaimer:
      '(This is an independent community event and is not affiliated with or endorsed by Figma.)',
  },
  schedule: [
    { time: '7:30 PM', title: 'Doors open · Registration & networking' },
    { time: '8:00 PM', title: 'Short kickoff · AI at Razorpay Design' },
    { time: '8:30 PM', title: 'Networking resumes · Dinner open' },
    { time: '9:30 PM', title: 'Figma Config 2026 livestream' },
    { time: '11:00 PM', title: 'Wrap' },
  ],
  calendar: {
    uid: 'ai-x-design-meetup-razorpay@razorpay-edge',
    startUtc: '20260624T140000Z', // 7:30 PM IST
    endUtc: '20260624T173000Z', // 11:00 PM IST
    description: 'AI × Design Meetup @ Razorpay — hosted by Razorpay Edge.',
  },
};

/* ------------------------------------------------------------------ *
 * Add-to-calendar (.ics) — a real, no-backend interaction.
 * ------------------------------------------------------------------ */

const downloadIcs = (event: EventData): void => {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Razorpay Edge//AI x Design Meetup//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.calendar.uid}`,
    'DTSTAMP:20260624T120000Z',
    `DTSTART:${event.calendar.startUtc}`,
    `DTEND:${event.calendar.endUtc}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.venueName}, ${event.venueArea}`,
    `DESCRIPTION:${event.calendar.description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'ai-x-design-meetup.ics';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
};

/* ------------------------------------------------------------------ *
 * Small building blocks
 * ------------------------------------------------------------------ */

const SectionLabel = ({ children }: { children: string }): JSX.Element => (
  <Text variant="caption" size="medium" weight="medium" color="surface.text.gray.muted">
    {children}
  </Text>
);

const InfoRow = ({
  icon,
  children,
}: {
  icon: JSX.Element;
  children: React.ReactNode;
}): JSX.Element => (
  <Box display="flex" gap="spacing.4" alignItems="center">
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexShrink={0}
      width="44px"
      height="44px"
      borderRadius="medium"
      backgroundColor="surface.background.gray.intense"
      elevation="lowRaised"
    >
      {icon}
    </Box>
    <Box>{children}</Box>
  </Box>
);

/* ------------------------------------------------------------------ *
 * Left rail
 * ------------------------------------------------------------------ */

const Cover = ({ event }: { event: EventData }): JSX.Element => (
  <Box
    backgroundColor="surface.background.primary.intense"
    borderRadius="large"
    padding="spacing.7"
    minHeight="340px"
    display="flex"
    flexDirection="column"
    justifyContent="space-between"
    elevation="midRaised"
    overflow="hidden"
  >
    <Box display="flex" alignItems="center" gap="spacing.3">
      <RazorpayIcon color="surface.icon.staticWhite.normal" size="large" />
      <Text weight="semibold" color="surface.text.staticWhite.normal">
        Razorpay
      </Text>
    </Box>

    <Box marginTop="spacing.8">
      <Heading as="span" size="2xlarge" weight="semibold" color="surface.text.staticWhite.normal">
        {event.coverHeadline}
      </Heading>
      <Box display="flex" alignItems="center" gap="spacing.2" marginTop="spacing.3">
        <Text color="surface.text.staticWhite.subtle">{event.coverSubtitle}</Text>
        <FigmaIcon color="surface.icon.staticWhite.subtle" size="medium" />
        <Text weight="medium" color="surface.text.staticWhite.normal">
          Figma Config
        </Text>
      </Box>
    </Box>
  </Box>
);

const PresentedBy = ({ event }: { event: EventData }): JSX.Element => {
  const [following, setFollowing] = useState(false);
  return (
    <Box>
      <Box display="flex" alignItems="center" justifyContent="space-between" gap="spacing.4">
        <Box display="flex" alignItems="center" gap="spacing.3" minWidth="spacing.0">
          <Avatar variant="square" color="primary" size="medium" name="Razorpay Edge" />
          <Box minWidth="spacing.0">
            <SectionLabel>Presented by</SectionLabel>
            <Text weight="semibold" truncateAfterLines={1}>
              {event.presenter.name}
            </Text>
          </Box>
        </Box>
        <Button
          variant={following ? 'tertiary' : 'secondary'}
          size="small"
          onClick={() => setFollowing((value) => !value)}
        >
          {following ? 'Following' : 'Follow'}
        </Button>
      </Box>
      <Text marginTop="spacing.4" size="small" color="surface.text.gray.subtle">
        {event.presenter.blurb}
      </Text>
    </Box>
  );
};

const Hosts = ({ event }: { event: EventData }): JSX.Element => (
  <Box>
    <SectionLabel>Hosted By</SectionLabel>
    <Divider marginY="spacing.4" />
    <Box display="flex" flexDirection="column" gap="spacing.4">
      {event.hosts.map((host) => (
        <Box key={host.name} display="flex" alignItems="center" gap="spacing.3">
          <Avatar size="small" color={host.color} name={host.name} />
          <Text weight="medium">{host.name}</Text>
        </Box>
      ))}
    </Box>
  </Box>
);

const Going = ({ event }: { event: EventData }): JSX.Element => (
  <Box>
    <SectionLabel>{`${event.goingCount} Going`}</SectionLabel>
    <Divider marginY="spacing.4" />
    <Box display="flex" alignItems="center" gap="spacing.4">
      <AvatarGroup size="small" maxCount={5}>
        {event.goingAvatars.map((person) => (
          <Avatar key={person.name} color={person.color} name={person.name} />
        ))}
      </AvatarGroup>
    </Box>
    <Text marginTop="spacing.4" size="small" color="surface.text.gray.subtle">
      {event.goingSummary}
    </Text>
  </Box>
);

/* ------------------------------------------------------------------ *
 * Right column
 * ------------------------------------------------------------------ */

const WhenWhere = ({ event }: { event: EventData }): JSX.Element => (
  <Box display="flex" flexDirection="column" gap="spacing.5">
    <InfoRow
      icon={
        <Box textAlign="center">
          <Text variant="caption" size="small" weight="semibold" color="surface.text.primary.normal">
            {event.month}
          </Text>
          <Text weight="semibold" size="small">
            {event.day}
          </Text>
        </Box>
      }
    >
      <Text weight="semibold">{event.dateLabel}</Text>
      <Text size="small" color="surface.text.gray.subtle">
        {event.timeLabel}
      </Text>
    </InfoRow>

    <InfoRow icon={<MapPinIcon color="surface.icon.gray.subtle" size="medium" />}>
      <Box display="flex" alignItems="center" gap="spacing.2">
        <Link
          href={event.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          icon={ExternalLinkIcon}
          iconPosition="right"
        >
          {event.venueName}
        </Link>
      </Box>
      <Text size="small" color="surface.text.gray.subtle">
        {event.venueArea}
      </Text>
    </InfoRow>
  </Box>
);

const RsvpCard = ({ event }: { event: EventData }): JSX.Element => {
  const [addedToCalendar, setAddedToCalendar] = useState(false);

  const handleAddToCalendar = (): void => {
    downloadIcs(event);
    setAddedToCalendar(true);
  };

  return (
    <Card backgroundColor="surface.background.gray.intense" padding="spacing.7" elevation="lowRaised">
      <CardBody>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between">
          <Avatar size="medium" color="primary" name="AI Design" />
          <Indicator color="notice" emphasis="intense" accessibilityLabel="This event is live now">
            LIVE
          </Indicator>
        </Box>

        <Heading as="h2" size="large" marginTop="spacing.4">
          {event.rsvpStatus}
        </Heading>

        <Box
          display="flex"
          flexDirection={{ base: 'column', s: 'row' }}
          gap="spacing.3"
          marginTop="spacing.5"
          alignItems={{ base: 'stretch', s: 'center' }}
        >
          <Button
            size="large"
            icon={addedToCalendar ? CheckCircleIcon : CalendarIcon}
            iconPosition="left"
            onClick={handleAddToCalendar}
          >
            {addedToCalendar ? 'Added to Calendar' : 'Add to Calendar'}
          </Button>
          <Button size="large" variant="secondary" icon={TicketIcon} iconPosition="left">
            My Ticket
          </Button>
          <Box flexGrow={1} />
          <Button size="large" variant="tertiary" icon={ShareIcon} iconPosition="left">
            Invite a Friend
          </Button>
        </Box>

        {addedToCalendar ? (
          <Box marginTop="spacing.4">
            <Badge color="positive" emphasis="subtle" icon={CheckCircleIcon}>
              Calendar invite downloaded
            </Badge>
          </Box>
        ) : null}

        <Text marginTop="spacing.5" size="small" color="surface.text.gray.subtle">
          No longer able to attend? Notify the host by{' '}
          <Link size="small" href="#" onClick={(clickEvent) => clickEvent.preventDefault()}>
            canceling your registration
          </Link>
          .
        </Text>

        <Divider marginY="spacing.6" />

        <Box display="flex" alignItems="center" justifyContent="space-between" gap="spacing.4">
          <Box>
            <Text weight="semibold">Get Ready for the Event</Text>
            <Text size="small" color="surface.text.gray.subtle">
              Profile Complete · Reminder: SMS & Email
            </Text>
          </Box>
          <ChevronRightIcon color="surface.icon.gray.subtle" size="medium" />
        </Box>
      </CardBody>
    </Card>
  );
};

const About = ({ event }: { event: EventData }): JSX.Element => (
  <Card backgroundColor="surface.background.gray.intense" padding="spacing.7" elevation="lowRaised">
    <CardBody>
      <SectionLabel>About Event</SectionLabel>
      <Divider marginY="spacing.4" />
      <Heading as="h2" size="large">
        {event.about.heading}
      </Heading>
      <Box display="flex" flexDirection="column" gap="spacing.4" marginTop="spacing.5">
        {event.about.paragraphs.map((paragraph, index) => (
          <Text key={index} color="surface.text.gray.subtle">
            {paragraph}
          </Text>
        ))}
        <Text color="surface.text.gray.normal" weight="semibold">
          Seats are limited.
        </Text>
        <Text size="small" color="surface.text.gray.muted">
          {event.about.disclaimer}
        </Text>
      </Box>
    </CardBody>
  </Card>
);

const Schedule = ({ event }: { event: EventData }): JSX.Element => (
  <Card backgroundColor="surface.background.gray.intense" padding="spacing.7" elevation="lowRaised">
    <CardBody>
      <SectionLabel>Schedule</SectionLabel>
      <Divider marginY="spacing.4" />
      <Box display="flex" flexDirection="column">
        {event.schedule.map((item, index) => (
          <Box key={item.time}>
            <Box display="flex" gap="spacing.4" alignItems="flex-start">
              <Box display="flex" flexDirection="column" alignItems="center" flexShrink={0}>
                <Indicator color="primary" emphasis="intense" accessibilityLabel={item.time} />
              </Box>
              <Box paddingBottom={index === event.schedule.length - 1 ? 'spacing.0' : 'spacing.5'}>
                <Text weight="semibold" color="surface.text.primary.normal">
                  {item.time}
                </Text>
                <Text size="small" color="surface.text.gray.subtle">
                  {item.title}
                </Text>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </CardBody>
  </Card>
);

/* ------------------------------------------------------------------ *
 * Page
 * ------------------------------------------------------------------ */

export const EventPage = ({ event = meetup }: { event?: EventData }): JSX.Element => {
  return (
    <Box
      as="main"
      backgroundColor="surface.background.gray.subtle"
      minHeight="100vh"
      paddingX={{ base: 'spacing.5', m: 'spacing.8' }}
      paddingY={{ base: 'spacing.7', m: 'spacing.10' }}
    >
      <Box
        maxWidth="1080px"
        margin="auto"
        display="flex"
        flexDirection={{ base: 'column', l: 'row' }}
        gap={{ base: 'spacing.8', l: 'spacing.10' }}
      >
        {/* Left rail */}
        <Box
          width={{ base: '100%', l: '360px' }}
          flexShrink={0}
          display="flex"
          flexDirection="column"
          gap="spacing.7"
        >
          <Cover event={event} />
          <PresentedBy event={event} />
          <Hosts event={event} />
          <Going event={event} />
        </Box>

        {/* Right column */}
        <Box flex="1" display="flex" flexDirection="column" gap="spacing.7">
          <Heading as="h1" size="2xlarge">
            {event.title}
          </Heading>
          <WhenWhere event={event} />
          <RsvpCard event={event} />
          <About event={event} />
          <Schedule event={event} />
        </Box>
      </Box>
    </Box>
  );
};

export default EventPage;
