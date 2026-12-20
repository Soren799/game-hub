import { Makers } from '@edgeone/makers-sdk'
import { appendFileSync } from 'node:fs'

const name = 'game-hub'
const area = 'overseas'
const token = process.env.EDGEONE_API_TOKEN?.trim()
const pinned = process.env.EDGEONE_PROJECT_ID?.trim()

async function publish() {
  if (!token) throw new Error('Missing EDGEONE_API_TOKEN')
  const makers = new Makers({ token })
  let projectId = pinned
  if (!projectId) {
    // Never overwrite a pre-existing project on the first run.
    for await (const project of makers.projects.listAll({ name })) {
      if (project.name === name) {
        throw new Error('Existing game-hub found. Verify it and set EDGEONE_PROJECT_ID before publishing.')
      }
    }
    const created = await makers.projects.create({ name, area })
    projectId = created.projectId
    console.log('Created game-hub. Set EDGEONE_PROJECT_ID to:', projectId)
  }
  if (!projectId) throw new Error('No project ID')
  const project = await makers.projects.get({ projectId })
  if (project.name !== name || project.projectId !== projectId ||
      (project.area && project.area.toLowerCase() !== area) ||
      (project.provider && project.provider.toLowerCase() !== 'upload')) {
    throw new Error('EdgeOne project mismatch. Upload stopped.')
  }

  const deployment = await makers.deployments.deploy({
    projectId, env: 'Production', artifact: { directory: './dist' },
    wait: true, timeout: 540,
    onStatusChange: ({ deployment }) => console.log('Deployment:', deployment.status)
  })
  if (deployment.status !== 'Success') throw new Error('Deployment status: ' + deployment.status)
  console.log('Published game-hub:', deployment.deploymentId)
  const result = await makers.projects.get({ projectId })
  const summary = ['## GameHub 发布成功', '', '项目 ID：' + projectId, '部署 ID：' + deployment.deploymentId]
  if (result.presetDomain) {
    console.log('GameHub domain:', result.presetDomain)
    summary.push('预设域名：' + result.presetDomain)
  }
  if (deployment.previewUrl?.startsWith('https://')) {
    summary.push('', '[打开临时预览](' + deployment.previewUrl + ')')
  }
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n\n') + '\n')
  }
}

publish().catch(error => {
  const message = String(error.message).replaceAll(token || '***', '***')
  console.error('Publish failed:', error.code || error.name, message)
  process.exitCode = 1
})
