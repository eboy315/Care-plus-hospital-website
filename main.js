/**
 * go-ai Studio | Professional AI Studio System v2.0
 * Powered by Decipher Innovate
 * 
 * TABLE OF CONTENTS:
 * Part 1: DOM Elements, Variables, & Initialization
 * Part 2: Sidebar, Mobile Menu, & Theme System
 * Part 3: Core Chat Engine & AI Animation
 * Part 4: History, Persistence, & Export
 * Part 5: Advanced Features (Markdown, Code, Voice, Image, Settings)
 */

class GoAIStudio {
  constructor() {
    /**
     * ============================================================
     * PART 1: DOM ELEMENTS, VARIABLES, & INITIALIZATION
     * ============================================================
     */
    this.state = {
      theme: localStorage.getItem('goai-theme') || 'light',
      isSidebarCollapsed: localStorage.getItem('goai-sidebar-collapsed') === 'true',
      isGenerating: false,
      chatActive: false,
      currentModel: 'gpt-4',
      temperature: 0.7,
      history: JSON.parse(localStorage.getItem('goai-history') || '[]'),
      currentChatId: null,
      settings: JSON.parse(localStorage.getItem('goai-settings') || JSON.stringify({
        autoScroll: true,
        showTimestamps: true,
        enableMarkdown: true,
        enableCodeHighlight: true,
        enableNotifications: true
      }))
    };

    this.init();
  }

  init() {
    this.cacheElements();
    this.bindEvents();
    this.applyTheme();
    this.applySidebarState();
    this.renderHistory();
    this.setupMarked();
    this.hideLoader();
    this.showToast('Welcome back to go-ai Studio!', 'success');
  }

  cacheElements() {
    this.dom = {
      body: document.body,
      sidebar: document.getElementById('sidebar'),
      sidebarOverlay: document.getElementById('sidebarOverlay'),
      toggleSidebarBtn: document.getElementById('toggleSidebarBtn'),
      mobileMenuBtn: document.getElementById('mobileMenuBtn'),
      btnNewChat: document.getElementById('btnNewChat'),
      historyList: document.getElementById('historyList'),
      btnClearHistory: document.getElementById('btnClearHistory'),
      
      themeToggleBtn: document.getElementById('themeToggleBtn'),
      btnExport: document.getElementById('btnExport'),
      btnHelp: document.getElementById('btnHelp'),
      
      contentArea: document.getElementById('contentArea'),
      welcomeScreen: document.getElementById('welcomeScreen'),
      chatArea: document.getElementById('chatArea'),
      messagesContainer: document.getElementById('messagesContainer'),
      
      promptInput: document.getElementById('promptInput'),
      btnSend: document.getElementById('btnSend'),
      btnClear: document.getElementById('btnClear'),
      btnAttach: document.getElementById('btnAttach'),
      btnVoice: document.getElementById('btnVoice'),
      charCount: document.getElementById('charCount'),
      
      modelSelect: document.getElementById('modelSelect'),
      temperatureSlider: document.getElementById('temperatureSlider'),
      tempValue: document.getElementById('tempValue'),
      btnToggleOptions: document.getElementById('btnToggleOptions'),
      advancedOptions: document.getElementById('advancedOptions'),
      systemPrompt: document.getElementById('systemPrompt'),
      
      settingsModal: document.getElementById('settingsModal'),
      btnSettings: document.getElementById('btnSettings'),
      btnCloseSettings: document.getElementById('btnCloseSettings'),
      
      loadingOverlay: document.getElementById('loadingOverlay'),
      toastContainer: document.getElementById('toastContainer')
    };
  }

  bindEvents() {
    // Sidebar & Navigation
    if (this.dom.toggleSidebarBtn) this.dom.toggleSidebarBtn.addEventListener('click', () => this.toggleSidebar());
    if (this.dom.mobileMenuBtn) this.dom.mobileMenuBtn.addEventListener('click', () => this.toggleMobileSidebar());
    if (this.dom.sidebarOverlay) this.dom.sidebarOverlay.addEventListener('click', () => this.toggleMobileSidebar());
    if (this.dom.btnNewChat) this.dom.btnNewChat.addEventListener('click', () => this.createNewChat());
    if (this.dom.btnClearHistory) this.dom.btnClearHistory.addEventListener('click', () => this.clearHistory());

    // Header Actions
    if (this.dom.themeToggleBtn) this.dom.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    if (this.dom.btnExport) this.dom.btnExport.addEventListener('click', () => this.exportChat());
    if (this.dom.btnHelp) this.dom.btnHelp.addEventListener('click', () => this.showHelp());

    // Chat Input
    if (this.dom.promptInput) {
      this.dom.promptInput.addEventListener('input', () => this.handleInput());
      this.dom.promptInput.addEventListener('keydown', (e) => this.handleKeyDown(e));
    }
    if (this.dom.btnSend) this.dom.btnSend.addEventListener('click', () => this.handleSend());
    if (this.dom.btnClear) this.dom.btnClear.addEventListener('click', () => this.clearInput());
    if (this.dom.btnVoice) this.dom.btnVoice.addEventListener('click', () => this.startVoiceInput());
    if (this.dom.btnAttach) this.dom.btnAttach.addEventListener('click', () => this.handleAttachment());

    // Options & Settings
    if (this.dom.modelSelect) this.dom.modelSelect.addEventListener('change', (e) => this.state.currentModel = e.target.value);
    if (this.dom.temperatureSlider) this.dom.temperatureSlider.addEventListener('input', (e) => this.handleTempChange(e));
    if (this.dom.btnToggleOptions) this.dom.btnToggleOptions.addEventListener('click', () => this.toggleAdvancedOptions());
    if (this.dom.btnSettings) this.dom.btnSettings.addEventListener('click', () => this.toggleSettingsModal(true));
    if (this.dom.btnCloseSettings) this.dom.btnCloseSettings.addEventListener('click', () => this.toggleSettingsModal(false));

    // Quick Prompts
    document.querySelectorAll('.prompt-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        this.dom.promptInput.value = chip.dataset.prompt;
        this.handleInput();
        this.handleSend();
      });
    });
  }

  /**
   * ============================================================
   * PART 2: SIDEBAR, MOBILE MENU, & THEME SYSTEM
   * ============================================================
   */

  toggleSidebar() {
    this.state.isSidebarCollapsed = !this.state.isSidebarCollapsed;
    this.applySidebarState();
    localStorage.setItem('goai-sidebar-collapsed', this.state.isSidebarCollapsed);
  }

  applySidebarState() {
    if (this.state.isSidebarCollapsed) {
      this.dom.sidebar.classList.add('collapsed');
      const icon = this.dom.toggleSidebarBtn.querySelector('i');
      if (icon) icon.classList.replace('fa-chevron-left', 'fa-chevron-right');
    } else {
      this.dom.sidebar.classList.remove('collapsed');
      const icon = this.dom.toggleSidebarBtn.querySelector('i');
      if (icon) icon.classList.replace('fa-chevron-right', 'fa-chevron-left');
    }
  }

  toggleMobileSidebar() {
    this.dom.sidebar.classList.toggle('active');
    this.dom.sidebarOverlay.classList.toggle('active');
  }

  toggleTheme() {
    this.state.theme = this.state.theme === 'light' ? 'dark' : 'light';
    this.applyTheme();
    localStorage.setItem('goai-theme', this.state.theme);
    this.showToast(`Switched to ${this.state.theme} mode`, 'info');
  }

  applyTheme() {
    this.dom.body.setAttribute('data-theme', this.state.theme);
    const icon = this.dom.themeToggleBtn.querySelector('i');
    if (icon) {
      if (this.state.theme === 'dark') {
        icon.classList.replace('fa-moon', 'fa-sun');
      } else {
        icon.classList.replace('fa-sun', 'fa-moon');
      }
    }
  }

  /**
   * ============================================================
   * PART 3: CORE CHAT ENGINE & AI ANIMATION
   * ============================================================
   */

  handleInput() {
    const val = this.dom.promptInput.value;
    if (this.dom.charCount) this.dom.charCount.textContent = val.length;
    
    // Auto-resize
    this.dom.promptInput.style.height = 'auto';
    this.dom.promptInput.style.height = (this.dom.promptInput.scrollHeight) + 'px';
    
    // Toggle clear button
    if (this.dom.btnClear) this.dom.btnClear.style.display = val.length > 0 ? 'flex' : 'none';
  }

  handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.handleSend();
    }
  }

  async handleSend() {
    const prompt = this.dom.promptInput.value.trim();
    if (!prompt || this.state.isGenerating) return;

    this.state.isGenerating = true;
    this.dom.btnSend.disabled = true;

    if (!this.state.chatActive) {
      this.state.chatActive = true;
      this.dom.welcomeScreen.style.display = 'none';
      this.dom.chatArea.style.display = 'block';
    }

    // Add User Message
    this.addMessage('user', prompt);
    this.clearInput();

    // AI Processing
    await this.processAIResponse(prompt);

    this.state.isGenerating = false;
    this.dom.btnSend.disabled = false;
    this.saveChatToHistory(prompt);
  }

  addMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const inner = document.createElement('div');
    inner.className = 'message-inner';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = role === 'ai' ? '<i class="fas fa-sparkles"></i>' : '<i class="fas fa-user"></i>';
    
    const contentBox = document.createElement('div');
    contentBox.className = 'message-content';
    
    if (role === 'ai') {
      contentBox.innerHTML = this.renderMarkdown(content);
    } else {
      contentBox.textContent = content;
    }

    inner.appendChild(avatar);
    inner.appendChild(contentBox);
    messageDiv.appendChild(inner);
    this.dom.messagesContainer.appendChild(messageDiv);
    
    this.scrollToBottom();
    if (role === 'ai') this.highlightCode();
  }

  async processAIResponse(prompt) {
    this.showTypingIndicator();
    
    // Simulate thinking delay based on model
    const delay = this.state.currentModel === 'gpt-4' ? 2000 : 1000;
    await new Promise(r => setTimeout(r, delay));
    
    this.removeTypingIndicator();

    let response = "";
    if (this.state.currentModel === 'image') {
      const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true&seed=${Math.floor(Math.random()*1000)}`;
      response = `I've generated a high-quality visual based on your request:\n\n![Generated Image](${imageUrl})`;
    } else {
      // Professional Mock Responses
      if (prompt.toLowerCase().includes('code')) {
        response = "Certainly! Here is a professional implementation for you:\n\n```javascript\n// go-ai professional snippet\nfunction calculatePremiumROI(investment, period) {\n  const rate = 0.15;\n  return investment * Math.pow((1 + rate), period);\n}\n\nconsole.log(calculatePremiumROI(10000, 5));\n```";
      } else if (prompt.toLowerCase().includes('who are you')) {
        response = "I am **go-ai Studio**, an advanced AI assistant powered by **Decipher Innovate**. I am designed to help you with coding, creative writing, analysis, and high-fidelity image generation.";
      } else {
        response = `As an advanced AI, I've analyzed your request: "${prompt}". \n\nI can help you elaborate on this topic, provide data-driven insights, or generate creative assets. How would you like to proceed?`;
      }
    }

    this.addMessage('ai', response);
  }

  showTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'message ai typing-indicator-msg';
    indicator.id = 'typingIndicator';
    indicator.innerHTML = `
      <div class="message-inner">
        <div class="message-avatar"><i class="fas fa-sparkles"></i></div>
        <div class="message-content">
          <div class="typing-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    `;
    this.dom.messagesContainer.appendChild(indicator);
    this.scrollToBottom();
  }

  removeTypingIndicator() {
    const el = document.getElementById('typingIndicator');
    if (el) el.remove();
  }

  /**
   * ============================================================
   * PART 4: HISTORY, PERSISTENCE, & EXPORT
   * ============================================================
   */

  saveChatToHistory(prompt) {
    const title = prompt.length > 30 ? prompt.substring(0, 30) + '...' : prompt;
    const newHistory = {
      id: Date.now(),
      title: title,
      date: new Date().toLocaleString()
    };
    this.state.history.unshift(newHistory);
    if (this.state.history.length > 25) this.state.history.pop();
    localStorage.setItem('goai-history', JSON.stringify(this.state.history));
    this.renderHistory();
  }

  renderHistory() {
    if (!this.dom.historyList) return;
    this.dom.historyList.innerHTML = '';
    if (this.state.history.length === 0) {
      this.dom.historyList.innerHTML = '<div style="padding: 1rem; font-size: 0.8rem; opacity: 0.5; text-align: center;">No history yet</div>';
      return;
    }

    this.state.history.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'history-item';
      btn.innerHTML = `<i class="far fa-comment-alt"></i> ${item.title}`;
      btn.addEventListener('click', () => this.loadChat(item.id));
      this.dom.historyList.appendChild(btn);
    });
  }

  loadChat(id) {
    this.showToast('Loading conversation...', 'info');
    // In a real app, this would fetch from a DB. Here we simulate:
    this.createNewChat();
    this.addMessage('user', 'This is a restored conversation from your history.');
    this.addMessage('ai', 'Welcome back! How can I continue assisting you with this project?');
  }

  clearHistory() {
    if (confirm('Are you sure you want to clear all history?')) {
      this.state.history = [];
      localStorage.setItem('goai-history', '[]');
      this.renderHistory();
      this.showToast('History cleared', 'info');
    }
  }

  createNewChat() {
    this.state.chatActive = false;
    this.dom.welcomeScreen.style.display = 'block';
    this.dom.chatArea.style.display = 'none';
    this.dom.messagesContainer.innerHTML = '';
    this.clearInput();
    this.showToast('New chat started', 'success');
  }

  exportChat() {
    if (!this.state.chatActive) return this.showToast('Nothing to export', 'warning');
    
    const content = this.dom.messagesContainer.innerText;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `go-ai-chat-${Date.now()}.txt`;
    a.click();
    this.showToast('Chat exported successfully', 'success');
  }

  /**
   * ============================================================
   * PART 5: ADVANCED FEATURES (MARKDOWN, CODE, VOICE, IMAGE, SETTINGS)
   * ============================================================
   */

  setupMarked() {
    if (typeof marked !== 'undefined') {
      marked.setOptions({
        breaks: true,
        gfm: true,
        headerIds: false,
        mangle: false
      });
    }
  }

  renderMarkdown(text) {
    if (typeof marked !== 'undefined' && this.state.settings.enableMarkdown) {
      return DOMPurify.sanitize(marked.parse(text));
    }
    return text;
  }

  highlightCode() {
    if (typeof hljs !== 'undefined' && this.state.settings.enableCodeHighlight) {
      document.querySelectorAll('pre code').forEach((block) => {
        hljs.highlightElement(block);
      });
    }
  }

  startVoiceInput() {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      
      this.showToast('Listening...', 'info');
      this.dom.btnVoice.style.color = 'var(--danger)';
      
      recognition.onresult = (event) => {
        const text = event.results[0][0].transcript;
        this.dom.promptInput.value = text;
        this.handleInput();
        this.dom.btnVoice.style.color = '';
      };
      
      recognition.onerror = () => {
        this.showToast('Voice recognition error', 'danger');
        this.dom.btnVoice.style.color = '';
      };
      
      recognition.start();
    } else {
      this.showToast('Voice input not supported in this browser', 'warning');
    }
  }

  handleAttachment() {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        this.showToast(`Attached: ${file.name}`, 'success');
      }
    };
    input.click();
  }

  handleTempChange(e) {
    this.state.temperature = e.target.value;
    if (this.dom.tempValue) this.dom.tempValue.textContent = e.target.value;
  }

  toggleAdvancedOptions() {
    const isHidden = this.dom.advancedOptions.style.display === 'none';
    this.dom.advancedOptions.style.display = isHidden ? 'block' : 'none';
    const icon = this.dom.btnToggleOptions.querySelector('i');
    if (icon) icon.style.transform = isHidden ? 'rotate(180deg)' : '';
  }

  toggleSettingsModal(show) {
    if (show) {
      this.dom.settingsModal.classList.add('active');
    } else {
      this.dom.settingsModal.classList.remove('active');
    }
  }

  showToast(message, type = 'info') {
    if (!this.dom.toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
      success: 'fa-check-circle',
      info: 'fa-info-circle',
      warning: 'fa-exclamation-triangle',
      danger: 'fa-times-circle'
    };
    
    toast.innerHTML = `
      <i class="fas ${icons[type] || 'fa-info-circle'}"></i>
      <span>${message}</span>
    `;
    
    this.dom.toastContainer.appendChild(toast);
    
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  clearInput() {
    this.dom.promptInput.value = '';
    this.handleInput();
  }

  scrollToBottom() {
    if (this.state.settings.autoScroll) {
      this.dom.contentArea.scrollTop = this.dom.contentArea.scrollHeight;
    }
  }

  hideLoader() {
    if (this.dom.loadingOverlay) {
      setTimeout(() => {
        this.dom.loadingOverlay.classList.add('hidden');
      }, 800);
    }
  }

  showHelp() {
    this.showToast('How can we help? Contact Decipher Innovate support.', 'info');
  }
}

// Initialize the Studio
document.addEventListener('DOMContentLoaded', () => {
  window.goAI = new GoAIStudio();
});
