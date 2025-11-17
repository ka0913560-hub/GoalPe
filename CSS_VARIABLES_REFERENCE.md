# GoalPe CSS Variables Quick Reference

## 🎨 Theme Variables

### Background Variables
```css
--bg              /* Page background */
--panel-bg        /* Card/panel backgrounds */
--card            /* Alternative card background */
--surface         /* Alias for surface elements */
--bg-primary      /* Alias: panel-bg */
--bg-secondary    /* Alias: bg */
```

**Usage:**
```css
.my-card { background: var(--panel-bg); }
.page { background: var(--bg); }
```

---

### Text Variables
```css
--text            /* Primary text color */
--text-dim        /* Secondary/muted text */
--muted           /* Alias for text-dim */
--text-primary    /* Alias: text */
--text-secondary  /* Alias: text-dim */
```

**Usage:**
```css
.heading { color: var(--text); }
.subtitle { color: var(--text-dim); }
```

---

### Border Variables
```css
--border          /* Border color */
--border-color    /* Alias: border */
```

**Usage:**
```css
.card { border: 1px solid var(--border); }
```

---

### Brand Colors (Consistent in Both Modes)
```css
--brand-blue      /* #2563eb */
--brand-green     /* #10b981 */
--accent          /* #f59e0b */
```

**Usage:**
```css
.logo { color: var(--brand-blue); }
```

---

### Semantic Colors (Consistent in Both Modes)
```css
--primary-color   /* Blue - main CTA */
--primary-dark    /* Darker blue for hover */
--success-color   /* Green - success states */
--warning-color   /* Orange - warnings */
--danger-color    /* Red - errors */
--info-color      /* Cyan - info */
```

**Usage:**
```css
.btn-primary { background: var(--primary-color); }
.success-msg { color: var(--success-color); }
```

---

### Financial Colors (Consistent)
```css
--income-color    /* Green #22c55e */
--expense-color   /* Red #ef4444 */
--savings-color   /* Blue #3b82f6 */
```

**Usage:**
```css
.income { color: var(--income-color); }
```

---

## 🌓 Color Values

### Light Mode
| Variable | Value | Description |
|----------|-------|-------------|
| `--bg` | `#f7fafc` | Light blue-gray |
| `--panel-bg` | `#ffffff` | Pure white |
| `--text` | `#0f172a` | Dark slate |
| `--text-dim` | `#6b7280` | Medium gray |
| `--border` | `#e2e8f0` | Light gray |

### Dark Mode
| Variable | Value | Description |
|----------|-------|-------------|
| `--bg` | `#0d1117` | Deep dark blue |
| `--panel-bg` | `#161b22` | Dark panel |
| `--text` | `#c9d1d9` | Light gray-blue |
| `--text-dim` | `#8b949e` | Muted gray |
| `--border` | `#30363d` | Dark border |

---

## 📐 Spacing Variables
```css
--spacing-1       /* 0.25rem (4px) */
--spacing-2       /* 0.5rem (8px) */
--spacing-3       /* 0.75rem (12px) */
--spacing-4       /* 1rem (16px) */
--spacing-5       /* 1.25rem (20px) */
--spacing-6       /* 1.5rem (24px) */
--spacing-8       /* 2rem (32px) */
--spacing-12      /* 3rem (48px) */
--spacing-16      /* 4rem (64px) */
```

---

## 🔤 Typography Variables
```css
--font-size-xs    /* 0.75rem (12px) */
--font-size-sm    /* 0.875rem (14px) */
--font-size-base  /* 1rem (16px) */
--font-size-lg    /* 1.125rem (18px) */
--font-size-xl    /* 1.25rem (20px) */
--font-size-2xl   /* 1.5rem (24px) */
--font-size-3xl   /* 1.875rem (30px) */
```

---

## 🎯 Border Radius Variables
```css
--radius-sm       /* 0.25rem (4px) */
--radius-md       /* 0.375rem (6px) */
--radius-lg       /* 0.5rem (8px) */
--radius-xl       /* 0.75rem (12px) */
--radius-full     /* 9999px (circle) */
```

---

## 🌑 Shadow Variables
```css
--shadow-sm       /* Small shadow */
--shadow-md       /* Medium shadow */
--shadow-lg       /* Large shadow */
--shadow-xl       /* Extra large shadow */
--card-shadow     /* Card-specific shadow */
```

**Note:** Shadow values automatically adjust for dark mode (darker shadows)

---

## ⚡ Transition Variables
```css
--transition-fast  /* 150ms ease */
--transition-base  /* 250ms ease */
--transition-slow  /* 400ms ease */
```

---

## 🚫 When NOT to Use Variables

### Keep Hard-Coded Colors For:

1. **White text on colored backgrounds**
   ```css
   .btn-primary {
     background: var(--primary-color);
     color: #ffffff;  /* Keep white - not var(--text) */
   }
   ```

2. **Gradients with specific colors**
   ```css
   .wallet-card {
     background: linear-gradient(135deg, var(--brand-blue), var(--brand-green));
     color: #ffffff;  /* Keep white */
   }
   ```

3. **Semantic buttons with guaranteed contrast**
   ```css
   .save-btn {
     background: var(--success-color);
     color: #ffffff;  /* Keep white */
   }
   ```

4. **Chart colors that need to stand out**
   ```javascript
   backgroundColor: ['rgba(16, 185, 129, 0.8)', 'rgba(226, 232, 240, 0.6)']
   // These are intentional and won't change with theme
   ```

---

## ✅ Common Patterns

### Card Component
```css
.my-card {
  background: var(--panel-bg);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-6);
  box-shadow: var(--shadow-md);
}
```

### Input Field
```css
.my-input {
  background: var(--panel-bg);
  color: var(--text);
  border: 2px solid var(--border);
  padding: var(--spacing-3);
  border-radius: var(--radius-md);
}

.my-input:focus {
  border-color: var(--primary-color);
  outline: none;
}
```

### Heading
```css
.my-heading {
  color: var(--text);
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-4);
}
```

### Button (Colored)
```css
.my-btn {
  background: var(--primary-color);
  color: #ffffff;  /* Always white on colored buttons */
  padding: var(--spacing-3) var(--spacing-6);
  border: none;
  border-radius: var(--radius-md);
  transition: var(--transition-base);
}

.my-btn:hover {
  background: var(--primary-dark);
}
```

### Secondary Button
```css
.my-secondary-btn {
  background: var(--panel-bg);
  color: var(--text);
  border: 2px solid var(--border);
  padding: var(--spacing-3) var(--spacing-6);
  border-radius: var(--radius-md);
}

.my-secondary-btn:hover {
  border-color: var(--primary-color);
}
```

---

## 🔧 Dark Mode Specific Overrides

If you need dark-mode specific styles:

```css
.my-element {
  /* Default (light mode) */
  background: var(--panel-bg);
}

.dark-mode .my-element {
  /* Dark mode override (only if variables aren't enough) */
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
}
```

**But usually, variables handle everything automatically!**

---

## 📚 Examples from Real Components

### Balance Card
```css
.balance-card {
  background: var(--panel-bg);
  padding: var(--spacing-6);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  text-align: center;
}

.balance-amount {
  font-size: var(--font-size-3xl);
  font-weight: bold;
  color: var(--text);
}
```

### Goal Card
```css
.goal-card {
  background: var(--panel-bg);
  padding: var(--spacing-6);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border);
}

.goal-name {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text);
}
```

### Payment Form
```css
.payment-form-card {
  background: var(--panel-bg);
  padding: var(--spacing-6);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border);
}

.payment-form-card input {
  width: 100%;
  padding: var(--spacing-3);
  border: 2px solid var(--border);
  background: var(--bg);
  color: var(--text);
}
```

---

## 🎓 Best Practices

1. **Always use variables for backgrounds** - Let dark mode handle it
2. **Always use variables for text** - Ensures readability
3. **Always use variables for borders** - Proper contrast in both modes
4. **Keep white text on colored buttons** - Don't use var(--text) there
5. **Test in both modes** - Toggle dark mode to verify
6. **Use semantic variables** - `--text` not `--color-dark`
7. **Avoid hard-coding grays** - Use `--text-dim` or `--border`

---

## 🚀 Quick Migration Guide

### Before (Hard-coded)
```css
.card {
  background: #ffffff;
  color: #000000;
  border: 1px solid #e0e0e0;
}
```

### After (Variables)
```css
.card {
  background: var(--panel-bg);
  color: var(--text);
  border: 1px solid var(--border);
}
```

That's it! The variables handle both light and dark modes automatically.
