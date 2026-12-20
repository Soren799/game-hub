import { Makers } from '@edgeone/makers-sdk'
import { setTimeout as wait } from 'node:timers/promises'

const domain = 'play.7991111.xyz'
const projectId = process.env.EDGEONE_PROJECT_ID
const token = process.env.EDGEONE_API_TOKEN?.trim()

async function main() {
  if (!projectId || !token) throw new Error('Missing EdgeOne configuration')
  const makers = new Makers({ token })
  const project = await makers.projects.get({ projectId })
  if (project.name !== 'game-hub' || project.projectId !== projectId) {
    throw new Error('Wrong project')
  }

  const lookup = async () => {
    const domains = await makers.domains.DescribeZoneCustomDomains({ projectId })
    return domains.find(item => item.domain === domain)
  }
  let record = await lookup()
  if (!record && process.env.BIND === 'true') {
    await makers.domains.CreateZoneCustomDomain({ projectId, domain, env: 'Production' })
    console.log('Added domain to production:', domain)
    for (let attempt = 0; attempt < 5 && !record; attempt++) {
      await wait(3000)
      record = await lookup()
    }
  }
  if (!record) throw new Error('Domain not found on game-hub')
  // The repository is public. Never print the full response or verification values.
  console.log('Domain state:', JSON.stringify({
    domain, env: record.env, status: record.status, cname: record.cname,
    verification: record.ownershipVerification?.dnsVerification?.recordType,
    redirect: record.forceRedirect?.switch
  }))
  if (record.env && record.env.toLowerCase() !== 'production') {
    throw new Error('Domain is already linked to another environment. Left unchanged.')
  }
}

main().catch(error => {
  console.error('Domain check failed:', error.code || error.name,
    String(error.message).replaceAll(token || '***', '***').split('\n')[0].slice(0, 180))
  process.exitCode = 1
})
