import { reactive, watch } from 'vue'
import { starterState } from './data'

const STORAGE_KEY = 'dimitra-admin-state-v1'

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (!saved) return structuredClone(starterState)
  try {
    return { ...structuredClone(starterState), ...JSON.parse(saved) }
  } catch {
    return structuredClone(starterState)
  }
}

export const state = reactive(loadState())

watch(
  state,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true }
)

export function nextId(list, startAt = 1) {
  return list.reduce((max, item) => Math.max(max, Number(item.id) || startAt), startAt) + 1
}

export function saveCooperative(payload) {
  const clean = {
    ...payload,
    id: Number(payload.id),
    farmers: Number(payload.farmers || 0),
    top: Number(payload.top || 50),
    left: Number(payload.left || 50)
  }

  const existingIndex = state.cooperatives.findIndex((item) => item.id === clean.id)
  if (existingIndex >= 0) {
    state.cooperatives.splice(existingIndex, 1, clean)
    addLog(`Updated cooperative ${clean.name}`)
  } else {
    state.cooperatives.unshift(clean)
    addLog(`Created cooperative ${clean.name}`)
  }
}

export function saveFarmer(payload) {
  const clean = {
    ...payload,
    id: Number(payload.id),
    cooperativeId: Number(payload.cooperativeId),
    top: Number(payload.top || 50),
    left: Number(payload.left || 50)
  }

  const existingIndex = state.farmers.findIndex((item) => item.id === clean.id)
  if (existingIndex >= 0) {
    state.farmers.splice(existingIndex, 1, clean)
    addLog(`Updated farmer ${clean.name}`)
  } else {
    state.farmers.unshift(clean)
    addLog(`Created farmer ${clean.name}`)
  }
}

export function addLog(action, user = 'Ayden Admin') {
  state.activityLog.unshift({
    id: nextId(state.activityLog),
    action,
    user,
    time: new Date().toLocaleString()
  })
}

export function createActivationKey() {
  const digits = Math.floor(1000 + Math.random() * 9000)
  const item = {
    id: nextId(state.activationKeys),
    code: `DMT-AGRI-${digits}`,
    assignedTo: 'Unassigned',
    status: 'Pending',
    expires: '2026-12-31'
  }
  state.activationKeys.unshift(item)
  addLog(`Generated activation key ${item.code}`)
}

export function togglePaymentStatus(id) {
  const payment = state.payments.find((item) => item.id === id)
  if (!payment) return
  payment.status = payment.status === 'Paid' ? 'Pending' : 'Paid'
  addLog(`Changed payment status for ${payment.account} to ${payment.status}`)
}

export function toggleSurveyStatus(id) {
  const survey = state.surveys.find((item) => item.id === id)
  if (!survey) return
  survey.status = survey.status === 'Published' ? 'Draft' : 'Published'
  addLog(`Changed survey status for ${survey.title} to ${survey.status}`)
}
