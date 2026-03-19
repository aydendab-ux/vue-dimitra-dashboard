<template>
  <AppShell
    :title="activeTab"
    :subtitle="subtitle"
    :active-tab="activeTab"
    @change-tab="activeTab = $event"
  >
    <section class="stats-grid">
      <div class="stat-card"><span>Total Cooperatives</span><strong>{{ state.cooperatives.length }}</strong></div>
      <div class="stat-card"><span>Total Farmers</span><strong>{{ state.farmers.length }}</strong></div>
      <div class="stat-card"><span>Published Surveys</span><strong>{{ publishedSurveys }}</strong></div>
      <div class="stat-card"><span>Paid Accounts</span><strong>{{ paidCount }}</strong></div>
    </section>

    <section v-if="activeTab === 'Dashboard'" class="space-y">
      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Cooperative List</h2>
            <p>Create new cooperatives or edit existing ones and save changes live.</p>
          </div>
          <button class="primary-btn small" @click="openNewCoop">Create Cooperative</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Name</th><th>City</th><th>Region</th><th>Status</th><th>Farmers</th><th>Plan</th><th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="coop in state.cooperatives" :key="coop.id">
                <td>{{ coop.id }}</td>
                <td>{{ coop.name }}</td>
                <td>{{ coop.city }}</td>
                <td>{{ coop.region }}</td>
                <td><span class="status-pill" :class="statusClass(coop.status)">{{ coop.status }}</span></td>
                <td>{{ coop.farmers }}</td>
                <td>{{ coop.plan }}</td>
                <td><button class="table-link" @click="editCoop(coop)">Edit</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div>
            <h2>Farmer List</h2>
            <p>Add new farmers, update their profile, and save changes instantly.</p>
          </div>
          <button class="primary-btn small" @click="openNewFarmer">Add Farmer</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>ID</th><th>Cooperative</th><th>Region</th><th>Status</th><th>Crop</th><th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="farmer in state.farmers" :key="farmer.id">
                <td>{{ farmer.name }}</td>
                <td>{{ farmer.id }}</td>
                <td>{{ coopName(farmer.cooperativeId) }}</td>
                <td>{{ farmer.region }}</td>
                <td><span class="status-pill neutral">{{ farmer.status }}</span></td>
                <td>{{ farmer.crop }}</td>
                <td><button class="table-link" @click="editFarmer(farmer)">Edit</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'Admin roles'" class="panel">
      <div class="panel-header compact"><div><h2>Admin Roles</h2><p>Suggested role structure for your platform.</p></div></div>
      <div class="card-grid">
        <div class="feature-card" v-for="role in state.roles" :key="role.id">
          <h3>{{ role.title }}</h3>
          <p>{{ role.members }} assigned users</p>
          <div class="mini-tag">{{ role.access }}</div>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'Membership plan'" class="space-y">
      <div class="panel">
        <div class="panel-header compact"><div><h2>Membership Plans</h2><p>Plans for single crop, multiple crop, and family farming operations.</p></div></div>
        <div class="card-grid plans-grid">
          <div class="feature-card plan-card" v-for="plan in state.plans" :key="plan.id">
            <div class="plan-top">
              <h3>{{ plan.name }}</h3>
              <span class="price-pill">{{ plan.price }}</span>
            </div>
            <p>{{ plan.description }}</p>
            <ul class="feature-list">
              <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'Permissions'" class="panel">
      <div class="panel-header compact"><div><h2>Permissions</h2><p>Example permissions matrix with useful access levels.</p></div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Role</th><th>Module</th><th>Access Level</th></tr></thead>
          <tbody>
            <tr v-for="row in state.permissions" :key="row.id">
              <td>{{ row.role }}</td>
              <td>{{ row.module }}</td>
              <td>{{ row.level }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-else-if="activeTab === 'Activation keys'" class="panel">
      <div class="panel-header">
        <div><h2>Activation Keys</h2><p>Generate and track keys for cooperatives and accounts.</p></div>
        <button class="primary-btn small" @click="createActivationKey">Generate Key</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Code</th><th>Assigned To</th><th>Status</th><th>Expires</th></tr></thead>
          <tbody>
            <tr v-for="row in state.activationKeys" :key="row.id">
              <td>{{ row.code }}</td>
              <td>{{ row.assignedTo }}</td>
              <td><span class="status-pill" :class="statusClass(row.status)">{{ row.status }}</span></td>
              <td>{{ row.expires }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-else-if="activeTab === 'Crops overview'" class="space-y">
      <MapOverview :farmers="state.farmers" :cooperatives="state.cooperatives" />
      <div class="panel">
        <div class="panel-header compact"><div><h2>Crop Summary</h2><p>Live summary based on your farmer records.</p></div></div>
        <div class="crop-list">
          <div class="crop-item" v-for="crop in cropSummary" :key="crop.name">
            <span>{{ crop.name }}</span>
            <strong>{{ crop.count }} farmers</strong>
          </div>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'Survey builder'" class="panel">
      <div class="panel-header compact"><div><h2>Survey Builder</h2><p>Example survey area with draft and published states.</p></div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Survey</th><th>Questions</th><th>Status</th><th></th></tr></thead>
          <tbody>
            <tr v-for="survey in state.surveys" :key="survey.id">
              <td>{{ survey.title }}</td>
              <td>{{ survey.questions }}</td>
              <td><span class="status-pill" :class="statusClass(survey.status)">{{ survey.status }}</span></td>
              <td><button class="table-link" @click="toggleSurveyStatus(survey.id)">Toggle Status</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-else-if="activeTab === 'Payments'" class="panel">
      <div class="panel-header compact"><div><h2>Payments</h2><p>Track subscription status and quickly mark payments as paid.</p></div></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Account</th><th>Amount</th><th>Status</th><th>Due Date</th><th></th></tr></thead>
          <tbody>
            <tr v-for="payment in state.payments" :key="payment.id">
              <td>{{ payment.account }}</td>
              <td>{{ payment.amount }}</td>
              <td><span class="status-pill" :class="statusClass(payment.status)">{{ payment.status }}</span></td>
              <td>{{ payment.dueDate }}</td>
              <td><button class="table-link" @click="togglePaymentStatus(payment.id)">Toggle Paid</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-else-if="activeTab === 'Activity log'" class="panel">
      <div class="panel-header compact"><div><h2>Activity Log</h2><p>Recent actions appear here automatically when you save changes.</p></div></div>
      <div class="timeline">
        <div class="timeline-item" v-for="item in state.activityLog" :key="item.id">
          <div class="timeline-dot"></div>
          <div>
            <strong>{{ item.action }}</strong>
            <p>{{ item.user }} · {{ item.time }}</p>
          </div>
        </div>
      </div>
    </section>

    <section v-else-if="activeTab === 'Settings'" class="panel">
      <div class="panel-header compact"><div><h2>Settings</h2><p>Editable platform settings for branding and notification behavior.</p></div></div>
      <div class="form-grid">
        <label>
          Organization Name
          <input v-model="state.settings.organizationName" type="text" />
        </label>
        <label>
          Support Email
          <input v-model="state.settings.supportEmail" type="email" />
        </label>
        <label class="toggle-row">
          <span>Enable notifications</span>
          <input v-model="state.settings.notifications" type="checkbox" />
        </label>
        <label class="toggle-row">
          <span>Use dark sidebar</span>
          <input v-model="state.settings.darkSidebar" type="checkbox" />
        </label>
        <label class="toggle-row">
          <span>Auto-save drafts</span>
          <input v-model="state.settings.autoSaveDrafts" type="checkbox" />
        </label>
      </div>
    </section>

    <div v-if="showCoopModal" class="modal-backdrop">
      <div class="modal-card">
        <div class="panel-header compact">
          <div>
            <h2>{{ coopFormMode }} Cooperative</h2>
            <p>Save changes and the table updates immediately.</p>
          </div>
          <button class="icon-close" @click="showCoopModal = false">✕</button>
        </div>
        <div class="form-grid">
          <label>Cooperative Name<input v-model="coopForm.name" type="text" /></label>
          <label>Cooperative ID<input v-model="coopForm.id" type="number" :disabled="coopFormMode === 'Edit'" /></label>
          <label>City<input v-model="coopForm.city" type="text" /></label>
          <label>Region<input v-model="coopForm.region" type="text" /></label>
          <label>Contact Person<input v-model="coopForm.contact" type="text" /></label>
          <label>Email<input v-model="coopForm.email" type="email" /></label>
          <label>Farmers Registered<input v-model="coopForm.farmers" type="number" /></label>
          <label>Status
            <select v-model="coopForm.status"><option>Active</option><option>Pending</option><option>Suspended</option></select>
          </label>
          <label>Membership Plan
            <select v-model="coopForm.plan">
              <option v-for="plan in state.plans" :key="plan.id">{{ plan.name }}</option>
            </select>
          </label>
          <label>Map Top %<input v-model="coopForm.top" type="number" min="0" max="100" /></label>
          <label>Map Left %<input v-model="coopForm.left" type="number" min="0" max="100" /></label>
        </div>
        <div class="form-actions">
          <button class="secondary-btn" @click="showCoopModal = false">Cancel</button>
          <button class="primary-btn" @click="submitCoop">Save Changes</button>
        </div>
      </div>
    </div>

    <div v-if="showFarmerModal" class="modal-backdrop">
      <div class="modal-card">
        <div class="panel-header compact">
          <div>
            <h2>{{ farmerFormMode }} Farmer</h2>
            <p>Add or update a farmer and keep the table in sync.</p>
          </div>
          <button class="icon-close" @click="showFarmerModal = false">✕</button>
        </div>
        <div class="form-grid">
          <label>Full Name<input v-model="farmerForm.name" type="text" /></label>
          <label>Farmer ID<input v-model="farmerForm.id" type="number" :disabled="farmerFormMode === 'Edit'" /></label>
          <label>Region<input v-model="farmerForm.region" type="text" /></label>
          <label>Cooperative
            <select v-model="farmerForm.cooperativeId">
              <option v-for="coop in state.cooperatives" :key="coop.id" :value="coop.id">{{ coop.name }}</option>
            </select>
          </label>
          <label>Main Crop<input v-model="farmerForm.crop" type="text" /></label>
          <label>Farm Size<input v-model="farmerForm.farmSize" type="text" /></label>
          <label>Phone<input v-model="farmerForm.phone" type="text" /></label>
          <label>Status
            <select v-model="farmerForm.status"><option>Verified</option><option>Pending</option><option>Flagged</option></select>
          </label>
          <label>Map Top %<input v-model="farmerForm.top" type="number" min="0" max="100" /></label>
          <label>Map Left %<input v-model="farmerForm.left" type="number" min="0" max="100" /></label>
        </div>
        <div class="form-actions">
          <button class="secondary-btn" @click="showFarmerModal = false">Cancel</button>
          <button class="primary-btn" @click="submitFarmer">Save Changes</button>
        </div>
      </div>
    </div>
  </AppShell>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppShell from '../components/AppShell.vue'
import MapOverview from '../components/MapOverview.vue'
import { state, saveCooperative, saveFarmer, nextId, createActivationKey, togglePaymentStatus, toggleSurveyStatus } from '../store'

const activeTab = ref('Dashboard')

const subtitle = computed(() => {
  const subtitles = {
    Dashboard: 'Manage cooperatives and farmers with live updates',
    'Admin roles': 'Role groups and user access setup',
    'Membership plan': 'Pricing and access plans',
    Permissions: 'Permission matrix for modules and actions',
    'Activation keys': 'Key generation and assignment',
    'Crops overview': 'Map and crop distribution',
    'Survey builder': 'Questionnaire templates and statuses',
    Payments: 'Billing and subscription tracking',
    'Activity log': 'Recent actions and saved changes',
    Settings: 'Platform preferences and support settings'
  }
  return subtitles[activeTab.value]
})

const publishedSurveys = computed(() => state.surveys.filter((item) => item.status === 'Published').length)
const paidCount = computed(() => state.payments.filter((item) => item.status === 'Paid').length)

const cropSummary = computed(() => {
  const counts = state.farmers.reduce((acc, farmer) => {
    acc[farmer.crop] = (acc[farmer.crop] || 0) + 1
    return acc
  }, {})
  return Object.entries(counts).map(([name, count]) => ({ name, count }))
})

const showCoopModal = ref(false)
const showFarmerModal = ref(false)
const coopFormMode = ref('Create')
const farmerFormMode = ref('Create')

const defaultCoop = () => ({
  id: nextId(state.cooperatives, 880),
  name: '', city: '', region: '', status: 'Active', farmers: 0, contact: '', email: '', plan: 'One Crop', top: 50, left: 50
})

const defaultFarmer = () => ({
  id: nextId(state.farmers, 1000),
  name: '', cooperativeId: state.cooperatives[0]?.id ?? '', region: '', status: 'Verified', crop: '', phone: '', farmSize: '', top: 50, left: 50
})

const coopForm = ref(defaultCoop())
const farmerForm = ref(defaultFarmer())

const openNewCoop = () => {
  coopFormMode.value = 'Create'
  coopForm.value = defaultCoop()
  showCoopModal.value = true
}

const editCoop = (coop) => {
  coopFormMode.value = 'Edit'
  coopForm.value = { ...coop }
  showCoopModal.value = true
}

const openNewFarmer = () => {
  farmerFormMode.value = 'Create'
  farmerForm.value = defaultFarmer()
  showFarmerModal.value = true
}

const editFarmer = (farmer) => {
  farmerFormMode.value = 'Edit'
  farmerForm.value = { ...farmer }
  showFarmerModal.value = true
}

const submitCoop = () => {
  saveCooperative(coopForm.value)
  showCoopModal.value = false
}

const submitFarmer = () => {
  saveFarmer(farmerForm.value)
  showFarmerModal.value = false
}

const coopName = (id) => state.cooperatives.find((item) => item.id === id)?.name || `Co-op ${id}`

const statusClass = (status) => {
  const value = String(status).toLowerCase()
  if (value.includes('active') || value.includes('paid') || value.includes('published') || value.includes('used') || value.includes('verified')) return 'active'
  if (value.includes('pending') || value.includes('draft')) return 'pending'
  if (value.includes('overdue') || value.includes('suspended') || value.includes('flagged')) return 'danger'
  return 'neutral'
}
</script>
