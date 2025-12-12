window.API_BASE_URL = '';

const app = {
  init() {
    this.loadData();
    this.attachEventListeners();
  },

  attachEventListeners() {
    const refreshBtn = document.getElementById('refreshBtn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        refreshBtn.textContent = 'Actualizando...';
        setTimeout(() => {
            this.loadData();
            refreshBtn.textContent = 'Actualizar Datos';
        }, 800);
      });
    }
  },

  async loadData() {
    this.updateStats({
      nextAppointment: this.getRandomDate(),
      wellnessScore: Math.floor(Math.random() * (100 - 80) + 80), // Score between 80-100
      newMessages: Math.floor(Math.random() * 3),
    });

    this.loadActivity();
  },

  getRandomDate() {
      const dates = ['Hoy, 15:00', 'Mañana, 09:30', 'Jueves, 11:00', 'Lunes, 16:45'];
      return dates[Math.floor(Math.random() * dates.length)];
  },

  updateStats(data) {
    const elements = {
      nextAppointment: document.getElementById('nextAppointment'),
      wellnessScore: document.getElementById('wellnessScore'),
      newMessages: document.getElementById('newMessages'),
    };

    if (elements.nextAppointment) {
        elements.nextAppointment.textContent = data.nextAppointment;
        elements.nextAppointment.style.color = 'var(--primary-dark)';
    }

    if (elements.wellnessScore) {
        elements.wellnessScore.textContent = data.wellnessScore + '/100';
        elements.wellnessScore.style.color = 'var(--success)';
    }

    if (elements.newMessages) {
        elements.newMessages.textContent = data.newMessages;
        elements.newMessages.style.color = data.newMessages > 0 ? 'var(--warning)' : 'var(--text-secondary)';
    }
  },

  loadActivity() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;

    const activities = [
      { time: 'Hace 2 horas', action: 'Resultados de laboratorio disponibles', type: 'info' },
      { time: 'Ayer', action: 'Cita confirmada con Dr. Silva', type: 'success' },
      { time: 'Hace 2 días', action: 'Recordatorio de medicamento', type: 'warning' },
      { time: 'Semana pasada', action: 'Actualización de perfil completada', type: 'info' },
    ];

    activityList.innerHTML = activities.map(activity => `
      <div style="padding: 16px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 12px;">
        <div style="
            width: 8px; 
            height: 8px; 
            border-radius: 50%; 
            background-color: var(--${activity.type === 'info' ? 'primary' : activity.type});
        "></div>
        <div style="flex: 1;">
            <div style="font-weight: 500; color: var(--text-primary);">${activity.action}</div>
            <div style="color: var(--text-tertiary); font-size: 0.875rem;">${activity.time}</div>
        </div>
      </div>
    `).join('');
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}
