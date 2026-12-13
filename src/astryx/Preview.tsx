import { VStack, HStack, Layout, LayoutContent } from '@astryxdesign/core/Layout'
import { Text, Heading } from '@astryxdesign/core/Text'
import { Button } from '@astryxdesign/core/Button'
import { Icon } from '@astryxdesign/core/Icon'
import { Section } from '@astryxdesign/core/Section'
import { Grid } from '@astryxdesign/core/Grid'
import { Card } from '@astryxdesign/core/Card'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Divider } from '@astryxdesign/core/Divider'
import { ArrowRight, BookOpen, HeartHandshake, Users, Sprout, Phone, MessageCircleQuestion, Newspaper, ClipboardCheck, Stethoscope } from 'lucide-react'

const ways = [
  { icon: BookOpen, title: 'I want to understand', text: 'Clear, friendly information about mental health and wellbeing.', href: '/knowledge' },
  { icon: HeartHandshake, title: 'I need support', text: 'Guidance, practical tools and pathways to professional help.', href: '/support' },
  { icon: Users, title: 'I want connection', text: 'Supportive spaces where listening and understanding come first.', href: '/community' },
  { icon: Sprout, title: 'I need hope', text: 'Encouraging stories and ways to keep moving forward.', href: '/stories' },
]
const explore = [
  { icon: Stethoscope, title: 'Therapy & treatment types', text: 'What each kind of support involves, in plain language.', href: '/therapy-types' },
  { icon: MessageCircleQuestion, title: 'Answers', text: 'Short answers to the questions people ask most.', href: '/answers' },
  { icon: Newspaper, title: 'Featured reads', text: 'Articles written with care and reviewed before publishing.', href: '/featured-reads' },
  { icon: ClipboardCheck, title: 'Mental health tests', text: 'Private self-reflection tools. They are not diagnoses.', href: '/mental-health-tests' },
]

export default function Preview() {
  return <Layout content={<LayoutContent role="main" padding={6}>
    <VStack gap={10}>

      <HStack gap={3} justify="between" vAlign="center">
        <Text type="body" weight="bold">Mind Your Mind</Text>
        <Button label="Urgent help" variant="primary" href="/urgent-help" endContent={<Icon icon={Phone} size="sm" color="inherit" />} />
      </HStack>

      <Section variant="muted" padding={8}>
        <VStack gap={6} hAlign="center">
          <VStack gap={3} hAlign="center">
            <Text type="body" color="secondary" justify="center">A safe space to begin again</Text>
            <Heading level={1} type="display-2" justify="center" textWrap="balance">Your mind matters. Your story matters. You matter.</Heading>
            <Text type="body" color="secondary" justify="center" textWrap="balance">Whatever you are going through, you do not have to go through it alone. Find understanding, support and hope, one step at a time.</Text>
          </VStack>
          <HStack gap={3}>
            <Button label="I need support" variant="primary" href="#talk" endContent={<Icon icon={ArrowRight} size="sm" color="inherit" />} />
            <Button label="Explore mental health" variant="secondary" href="/knowledge" />
          </HStack>
        </VStack>
      </Section>

      <VStack gap={4}>
        <Heading level={2}>What brings you here today?</Heading>
        <Text type="body" color="secondary">There is no right or wrong place to begin.</Text>
        <Grid columns={{ minWidth: 240, max: 4 }} gap={4}>
          {ways.map(w => <ClickableCard key={w.title} label={w.title} href={w.href}>
            <VStack gap={2}><Icon icon={w.icon} size="md" /><Heading level={3}>{w.title}</Heading><Text type="body" color="secondary">{w.text}</Text></VStack>
          </ClickableCard>)}
        </Grid>
      </VStack>

      <Divider />

      <VStack gap={4}>
        <Heading level={2}>Explore</Heading>
        <Grid columns={{ minWidth: 260, max: 2 }} gap={4}>
          {explore.map(w => <ClickableCard key={w.title} label={w.title} href={w.href} variant="muted">
            <HStack gap={3} vAlign="start"><Icon icon={w.icon} size="md" /><VStack gap={1}><Heading level={3}>{w.title}</Heading><Text type="body" color="secondary">{w.text}</Text></VStack></HStack>
          </ClickableCard>)}
        </Grid>
      </VStack>

      <Card variant="green" padding={8}>
        <VStack gap={4}>
          <Heading level={2}>Talk to someone</Heading>
          <Text type="body">No account and no sign-up. Contact us in the way that feels most comfortable.</Text>
          <HStack gap={3}><Button label="Contact details" variant="primary" href="/contact" /><Button label="See urgent help" variant="secondary" href="/urgent-help" /></HStack>
          <Text type="body" color="secondary">Messages and missed calls are not monitored for emergencies.</Text>
        </VStack>
      </Card>

      <Text type="body" color="secondary">Mind Your Mind gives educational information and support pathways. It is not a diagnosis or a substitute for professional care.</Text>
    </VStack>
  </LayoutContent>} />
}
