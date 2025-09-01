// Dashboard data - embedded from the provided JSON
const dashboardData = {
  "overview": {
    "total_devops_jobs_uk_2025": 4685,
    "market_share_percentage": 7.64,
    "median_permanent_salary_gbp": 72500,
    "median_contract_rate_gbp": 501,
    "top_skill": "Kubernetes",
    "fastest_growing_skill": "Kubernetes (+13%)",
    "leading_industry": "Technology/Software (25%)",
    "remote_hybrid_percentage": 93
  },
  "salary_data": {
    "uk_permanent": {
      "median": 72500,
      "range": {"min": 50750, "max": 100000},
      "london": 80000,
      "outside_london": 65000
    },
    "uk_contract": {
      "median_daily": 501,
      "range_daily": {"min": 384, "max": 662},
      "london_daily": 525,
      "outside_london_daily": 478,
      "estimated_annual": 130260
    },
    "european_comparison": [
      {"country": "Switzerland", "median": 109500, "currency": "CHF"},
      {"country": "Netherlands", "median": 70000, "currency": "EUR"},
      {"country": "UK", "median": 65000, "currency": "GBP"},
      {"country": "Germany", "median": 63600, "currency": "EUR"},
      {"country": "France", "median": 55000, "currency": "EUR"},
      {"country": "Bulgaria", "median": 31800, "currency": "EUR"},
      {"country": "Poland", "median": 25000, "currency": "USD"}
    ]
  },
  "skills_demand": [
    {"skill": "Kubernetes", "job_percentage": 100, "growth_rate": 13, "category": "Containerization"},
    {"skill": "Docker", "job_percentage": 59, "growth_rate": 9, "category": "Containerization"},
    {"skill": "Python", "job_percentage": 56, "growth_rate": 9, "category": "Programming"},
    {"skill": "Jenkins", "job_percentage": 35, "growth_rate": 6.8, "category": "CI/CD"},
    {"skill": "Terraform", "job_percentage": 35, "growth_rate": 9, "category": "Infrastructure as Code"},
    {"skill": "Go", "job_percentage": 30, "growth_rate": 13, "category": "Programming"},
    {"skill": "GitLab", "job_percentage": 28, "growth_rate": 5, "category": "CI/CD"},
    {"skill": "Grafana", "job_percentage": 20, "growth_rate": 7, "category": "Monitoring"},
    {"skill": "Prometheus", "job_percentage": 19, "growth_rate": 8, "category": "Monitoring"}
  ],
  "industries": [
    {"name": "Technology/Software", "percentage": 25, "growth": "High", "typical_roles": ["Site Reliability Engineer", "DevOps Engineer", "Platform Engineer"], "average_salary_gbp": 75000},
    {"name": "Financial Services/FinTech", "percentage": 18, "growth": "High", "typical_roles": ["DevOps Engineer", "Cloud Security Engineer", "Platform Engineer"], "average_salary_gbp": 85000},
    {"name": "E-commerce", "percentage": 15, "growth": "High", "typical_roles": ["Cloud DevOps Engineer", "Automation Engineer"], "average_salary_gbp": 68000},
    {"name": "Healthcare", "percentage": 12, "growth": "Medium", "typical_roles": ["Cloud DevOps Engineer", "Infrastructure Engineer"], "average_salary_gbp": 70000},
    {"name": "Telecommunications", "percentage": 9, "growth": "High", "typical_roles": ["Network DevOps Engineer", "Cloud Infrastructure Engineer"], "average_salary_gbp": 72000},
    {"name": "Manufacturing", "percentage": 8, "growth": "Medium", "typical_roles": ["DevOps IoT Specialist", "Cloud Operations Engineer"], "average_salary_gbp": 65000},
    {"name": "Media/Entertainment", "percentage": 7, "growth": "Medium", "typical_roles": ["DevOps Automation Engineer", "Video Streaming Engineer"], "average_salary_gbp": 67000},
    {"name": "Government", "percentage": 6, "growth": "Medium", "typical_roles": ["Cybersecurity DevOps Engineer", "Cloud DevOps Specialist"], "average_salary_gbp": 60000}
  ],
  "market_trends": [
    {"year": 2023, "total_jobs": 9685, "market_percentage": 12.84},
    {"year": 2024, "total_jobs": 6277, "market_percentage": 7.27},
    {"year": 2025, "total_jobs": 4685, "market_percentage": 7.64}
  ],
  "employment_types": {
    "permanent": {
      "percentage": 65,
      "advantages": ["Job security", "Benefits package", "Career progression", "Training opportunities"],
      "salary_range": "£50,000 - £100,000",
      "job_count_2025": 555
    },
    "contract": {
      "percentage": 35,
      "advantages": ["Higher daily rates", "Flexibility", "Varied experience", "Immediate availability"],
      "rate_range": "£400 - £1,000+ per day",
      "job_count_2025": 654
    }
  },
  "work_arrangements": {"hybrid": 68, "fully_remote": 25, "office_only": 7},
  "regional_data": {
    "london": {"permanent_median": 80000, "contract_daily": 525, "job_percentage": 45},
    "outside_london": {"permanent_median": 65000, "contract_daily": 478, "job_percentage": 55}
  }
};

// Global variables
let currentSkillsData = [...dashboardData.skills_demand];
let currentIndustriesData = [...dashboardData.industries];
let isInitialized = false;

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('Dashboard initializing...');
  
  // Initialize all components
  initializeNavigation();
  populateSkillsTable();
  populateIndustryTable();
  initializeSalaryCalculator();
  initializeFilters();
  initializeExportFunctionality();
  addInteractiveElements();
  
  // Mark as initialized
  isInitialized = true;
  console.log('Dashboard initialized successfully');
  
  // Add fade-in animation to initial section
  const activeSection = document.querySelector('.dashboard-section.active');
  if (activeSection) {
    activeSection.classList.add('fade-in');
  }
});

// Fixed navigation functionality
function initializeNavigation() {
  console.log('Initializing navigation...');
  
  const navTabs = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.dashboard-section');
  
  console.log('Found', navTabs.length, 'nav tabs and', sections.length, 'sections');
  
  navTabs.forEach((tab, index) => {
    console.log('Setting up tab:', tab.dataset.section);
    
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const targetSectionId = this.dataset.section;
      console.log('Tab clicked:', targetSectionId);
      
      if (!targetSectionId) {
        console.error('No section ID found for tab');
        return;
      }
      
      // Remove active class from all tabs
      navTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      
      // Remove active class from all sections
      sections.forEach(s => {
        s.classList.remove('active', 'fade-in');
        s.style.display = 'none';
      });
      
      // Add active class to clicked tab
      this.classList.add('active');
      this.setAttribute('aria-selected', 'true');
      
      // Show target section
      const targetSection = document.getElementById(targetSectionId);
      if (targetSection) {
        console.log('Showing section:', targetSectionId);
        targetSection.style.display = 'block';
        targetSection.classList.add('active');
        
        // Add fade-in effect after a small delay
        setTimeout(() => {
          targetSection.classList.add('fade-in');
        }, 10);
        
        // Scroll to main content
        const mainContent = document.querySelector('.dashboard-main');
        if (mainContent) {
          mainContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        // Initialize section-specific functionality
        initializeSectionSpecificFeatures(targetSectionId);
      } else {
        console.error('Target section not found:', targetSectionId);
      }
    });
  });
  
  // Ensure overview section is visible by default
  const overviewSection = document.getElementById('overview');
  if (overviewSection) {
    overviewSection.style.display = 'block';
    overviewSection.classList.add('active');
  }
  
  console.log('Navigation setup complete');
}

// Initialize section-specific features
function initializeSectionSpecificFeatures(sectionId) {
  console.log('Initializing features for section:', sectionId);
  
  switch(sectionId) {
    case 'skills':
      // Refresh skills table if needed
      if (currentSkillsData.length > 0) {
        populateSkillsTable();
      }
      break;
    case 'industry':
      // Refresh industry table if needed
      if (currentIndustriesData.length > 0) {
        populateIndustryTable();
      }
      break;
    case 'salary':
      // Ensure salary calculator is ready
      const calcButton = document.getElementById('calculate-salary');
      if (calcButton && !calcButton.hasAttribute('data-initialized')) {
        initializeSalaryCalculator();
      }
      break;
  }
}

// Skills table functionality
function populateSkillsTable() {
  console.log('Populating skills table...');
  const tableBody = document.getElementById('skills-table-body');
  
  if (!tableBody) {
    console.error('Skills table body not found');
    return;
  }
  
  function renderSkillsTable(data) {
    tableBody.innerHTML = '';
    
    if (!data || data.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="5">No skills data available</td></tr>';
      return;
    }
    
    data.forEach(skill => {
      const row = document.createElement('tr');
      const trendClass = skill.growth_rate >= 10 ? 'trend-up' : 'trend-stable';
      const trendText = skill.growth_rate >= 10 ? '↗' : '→';
      
      row.innerHTML = `
        <td><strong>${skill.skill}</strong></td>
        <td><span class="status status--info">${skill.category}</span></td>
        <td><strong>${skill.job_percentage}%</strong></td>
        <td><strong>+${skill.growth_rate}%</strong></td>
        <td>
          <span class="trend-indicator ${trendClass}">
            ${trendText} ${skill.growth_rate >= 10 ? 'High Growth' : 'Stable'}
          </span>
        </td>
      `;
      
      row.classList.add('clickable');
      row.addEventListener('click', function() {
        showSkillDetails(skill);
      });
      
      tableBody.appendChild(row);
    });
  }
  
  renderSkillsTable(currentSkillsData);
  console.log('Skills table populated with', currentSkillsData.length, 'skills');
}

function showSkillDetails(skill) {
  const details = `${skill.skill} Details:\n\nCategory: ${skill.category}\nJob Percentage: ${skill.job_percentage}%\nGrowth Rate: +${skill.growth_rate}%\n\nThis skill is ${skill.growth_rate >= 10 ? 'experiencing high growth' : 'stable'} in the current market.`;
  alert(details);
}

// Industry table functionality
function populateIndustryTable() {
  console.log('Populating industry table...');
  const tableBody = document.getElementById('industry-table-body');
  
  if (!tableBody) {
    console.error('Industry table body not found');
    return;
  }
  
  tableBody.innerHTML = '';
  
  if (!currentIndustriesData || currentIndustriesData.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="5">No industry data available</td></tr>';
    return;
  }
  
  currentIndustriesData.forEach(industry => {
    const row = document.createElement('tr');
    const growthClass = industry.growth === 'High' ? 'status--success' : 'status--info';
    
    row.innerHTML = `
      <td><strong>${industry.name}</strong></td>
      <td><strong>${industry.percentage}%</strong></td>
      <td><strong>£${industry.average_salary_gbp.toLocaleString()}</strong></td>
      <td><span class="status ${growthClass}">${industry.growth}</span></td>
      <td>${industry.typical_roles.join(', ')}</td>
    `;
    
    row.classList.add('clickable');
    row.addEventListener('click', function() {
      showIndustryDetails(industry);
    });
    
    tableBody.appendChild(row);
  });
  
  console.log('Industry table populated with', currentIndustriesData.length, 'industries');
}

function showIndustryDetails(industry) {
  const roles = industry.typical_roles.join('\n• ');
  const details = `${industry.name} Industry Details:\n\nMarket Share: ${industry.percentage}%\nAverage Salary: £${industry.average_salary_gbp.toLocaleString()}\nGrowth Outlook: ${industry.growth}\n\nTypical Roles:\n• ${roles}`;
  alert(details);
}

// Salary calculator functionality
function initializeSalaryCalculator() {
  console.log('Initializing salary calculator...');
  
  const calculateButton = document.getElementById('calculate-salary');
  const resultDiv = document.getElementById('salary-result');
  
  if (!calculateButton) {
    console.error('Calculate salary button not found');
    return;
  }
  
  if (calculateButton.hasAttribute('data-initialized')) {
    return;
  }
  
  calculateButton.addEventListener('click', function(e) {
    e.preventDefault();
    console.log('Salary calculation requested');
    
    const experience = document.getElementById('calc-experience')?.value;
    const location = document.getElementById('calc-location')?.value;
    const type = document.getElementById('calc-type')?.value;
    
    if (!experience || !location || !type) {
      console.error('Missing calculation parameters');
      showNotification('Please select all options for salary calculation');
      return;
    }
    
    const salary = calculateSalary(experience, location, type);
    displaySalaryResult(salary, type, resultDiv);
  });
  
  calculateButton.setAttribute('data-initialized', 'true');
  console.log('Salary calculator initialized');
}

function calculateSalary(experience, location, type) {
  let baseSalary = type === 'contract' ? 
    (location === 'london' ? dashboardData.salary_data.uk_contract.london_daily : dashboardData.salary_data.uk_contract.outside_london_daily) :
    (location === 'london' ? dashboardData.salary_data.uk_permanent.london : dashboardData.salary_data.uk_permanent.outside_london);
  
  // Experience multipliers
  const experienceMultipliers = {
    'junior': 0.75,
    'mid': 1.0,
    'senior': 1.4
  };
  
  const finalSalary = Math.round(baseSalary * experienceMultipliers[experience]);
  
  return {
    amount: finalSalary,
    type: type,
    location: location,
    experience: experience
  };
}

function displaySalaryResult(salary, type, resultDiv) {
  if (!resultDiv) {
    console.error('Result div not found');
    return;
  }
  
  const locationText = salary.location === 'london' ? 'London' : 'Outside London';
  const experienceText = {
    'junior': 'Junior (0-2 years)',
    'mid': 'Mid-level (2-5 years)', 
    'senior': 'Senior (5+ years)'
  }[salary.experience];
  
  let resultText = '';
  if (type === 'contract') {
    const annualEquivalent = Math.round(salary.amount * 220); // 220 working days
    resultText = `
      <div style="margin-bottom: 12px;">
        <strong>Estimated Daily Rate:</strong>
        <div style="font-size: 24px; color: var(--color-primary); font-weight: bold;">
          £${salary.amount.toLocaleString()}/day
        </div>
      </div>
      <div style="font-size: 14px; color: var(--color-text-secondary);">
        Annual equivalent: ~£${annualEquivalent.toLocaleString()}<br>
        Location: ${locationText}<br>
        Experience: ${experienceText}
      </div>
    `;
  } else {
    resultText = `
      <div style="margin-bottom: 12px;">
        <strong>Estimated Annual Salary:</strong>
        <div style="font-size: 24px; color: var(--color-primary); font-weight: bold;">
          £${salary.amount.toLocaleString()}
        </div>
      </div>
      <div style="font-size: 14px; color: var(--color-text-secondary);">
        Location: ${locationText}<br>
        Experience: ${experienceText}
      </div>
    `;
  }
  
  resultDiv.innerHTML = resultText;
  resultDiv.style.display = 'block';
  resultDiv.classList.add('fade-in');
  
  showNotification('Salary calculated successfully!');
}

// Filter functionality
function initializeFilters() {
  console.log('Initializing filters...');
  
  // Skills filters
  const skillCategoryFilter = document.getElementById('skill-category');
  const sortByFilter = document.getElementById('sort-by');
  
  if (skillCategoryFilter) {
    skillCategoryFilter.addEventListener('change', filterSkills);
  }
  
  if (sortByFilter) {
    sortByFilter.addEventListener('change', filterSkills);
  }
  
  // Salary filters
  const regionFilter = document.getElementById('region-filter');
  const employmentFilter = document.getElementById('employment-filter');
  
  if (regionFilter) {
    regionFilter.addEventListener('change', updateSalaryDisplay);
  }
  
  if (employmentFilter) {
    employmentFilter.addEventListener('change', updateSalaryDisplay);
  }
  
  console.log('Filters initialized');
}

function filterSkills() {
  console.log('Filtering skills...');
  
  const categorySelect = document.getElementById('skill-category');
  const sortBySelect = document.getElementById('sort-by');
  
  if (!categorySelect || !sortBySelect) {
    console.error('Filter elements not found');
    return;
  }
  
  const category = categorySelect.value;
  const sortBy = sortBySelect.value;
  
  // Filter by category
  let filteredData = category === 'all' ? 
    [...dashboardData.skills_demand] : 
    dashboardData.skills_demand.filter(skill => skill.category === category);
  
  // Sort data
  if (sortBy === 'growth') {
    filteredData.sort((a, b) => b.growth_rate - a.growth_rate);
  } else {
    filteredData.sort((a, b) => b.job_percentage - a.job_percentage);
  }
  
  currentSkillsData = filteredData;
  populateSkillsTable();
  
  showNotification(`Filtered ${filteredData.length} skills by ${category} category`);
}

function updateSalaryDisplay() {
  const regionSelect = document.getElementById('region-filter');
  const employmentSelect = document.getElementById('employment-filter');
  
  if (!regionSelect || !employmentSelect) {
    return;
  }
  
  const region = regionSelect.value;
  const employmentType = employmentSelect.value;
  
  console.log(`Filtering by region: ${region}, employment type: ${employmentType}`);
  showNotification(`Filtered by ${region} region and ${employmentType} employment type`);
}

// Export functionality
function initializeExportFunctionality() {
  console.log('Initializing export functionality...');
  
  const exportButton = document.getElementById('export-data');
  const shareButton = document.getElementById('share-insights');
  
  if (exportButton) {
    exportButton.addEventListener('click', exportDashboardData);
  }
  
  if (shareButton) {
    shareButton.addEventListener('click', shareInsights);
  }
  
  console.log('Export functionality initialized');
}

function exportDashboardData() {
  const exportData = {
    overview: dashboardData.overview,
    skills_summary: currentSkillsData,
    industries_summary: currentIndustriesData,
    export_timestamp: new Date().toISOString(),
    source: 'DevOps Employment Demand Analysis Dashboard 2025'
  };
  
  const dataStr = JSON.stringify(exportData, null, 2);
  const dataBlob = new Blob([dataStr], {type: 'application/json'});
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'devops-employment-analysis-2025.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  showNotification('Dashboard data exported successfully!');
}

function shareInsights() {
  const insights = [
    `🚀 DevOps Market Insights 2025:`,
    `• ${dashboardData.overview.total_devops_jobs_uk_2025.toLocaleString()} DevOps jobs in UK`,
    `• Market share: ${dashboardData.overview.market_share_percentage}% of IT jobs`,
    `• Median salary: £${dashboardData.overview.median_permanent_salary_gbp.toLocaleString()}`,
    `• Top skill: ${dashboardData.overview.top_skill} (100% of jobs)`,
    `• Remote/Hybrid: ${dashboardData.overview.remote_hybrid_percentage}% of positions`,
    `\n#DevOps #TechJobs #2025Trends`
  ].join('\n');
  
  if (navigator.share) {
    navigator.share({
      title: 'DevOps Employment Demand Analysis 2025',
      text: insights
    }).then(() => {
      showNotification('Insights shared successfully!');
    }).catch(() => {
      copyToClipboard(insights);
    });
  } else {
    copyToClipboard(insights);
  }
}

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('Insights copied to clipboard!');
  }).catch(() => {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showNotification('Insights copied to clipboard!');
  });
}

// Enhanced interactive elements
function addInteractiveElements() {
  console.log('Adding interactive elements...');
  
  // Add hover effects to metric cards
  const metricCards = document.querySelectorAll('.metric-card');
  metricCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Add click functionality to insight cards
  const insightCards = document.querySelectorAll('.insight-card');
  insightCards.forEach(card => {
    card.addEventListener('click', function() {
      this.classList.add('interactive');
      setTimeout(() => this.classList.remove('interactive'), 200);
    });
  });
  
  // Add loading states for dynamic content
  const filterElements = document.querySelectorAll('select');
  filterElements.forEach(select => {
    select.addEventListener('change', function() {
      const targetTable = this.closest('section')?.querySelector('table tbody');
      if (targetTable) {
        targetTable.classList.add('loading');
        setTimeout(() => targetTable.classList.remove('loading'), 300);
      }
    });
  });
  
  console.log('Interactive elements added');
}

// Notification system
function showNotification(message) {
  console.log('Notification:', message);
  
  // Remove existing notification
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: var(--color-primary);
    color: var(--color-btn-primary-text);
    padding: 12px 20px;
    border-radius: var(--radius-base);
    z-index: 1000;
    box-shadow: var(--shadow-md);
    animation: slideIn 0.3s ease-out;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-medium);
    min-width: 200px;
    text-align: center;
    max-width: 300px;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-in forwards';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Add required CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .loading {
    position: relative;
    opacity: 0.6;
    pointer-events: none;
  }
  
  .loading::after {
    content: 'Loading...';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: var(--color-surface);
    padding: 8px 16px;
    border-radius: var(--radius-base);
    font-size: var(--font-size-sm);
    z-index: 10;
  }
`;
document.head.appendChild(style);

// Debug function for troubleshooting
window.debugDashboard = function() {
  console.log('Dashboard Debug Info:');
  console.log('Initialized:', isInitialized);
  console.log('Skills data:', currentSkillsData.length, 'items');
  console.log('Industries data:', currentIndustriesData.length, 'items');
  
  const navTabs = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.dashboard-section');
  console.log('Nav tabs:', navTabs.length);
  console.log('Sections:', sections.length);
  
  sections.forEach(section => {
    console.log('Section:', section.id, 'visible:', section.classList.contains('active'));
  });
};