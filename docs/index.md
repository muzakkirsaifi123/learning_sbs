---
hide:
  - navigation
  - toc
---

<style>
.md-typeset h1 {
  text-align: center;
  font-size: 3rem !important;
  margin-bottom: 0.5rem;
}
.hero-subtitle {
  text-align: center;
  font-size: 1.2rem;
  color: var(--md-default-fg-color--light);
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}
.search-box-home {
  max-width: 500px;
  margin: 2rem auto;
  position: relative;
}
.search-box-home input {
  width: 100%;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  border: 2px solid var(--mz-border-color);
  border-radius: 50px;
  background: var(--md-default-bg-color);
  color: var(--md-default-fg-color);
  transition: all 0.3s ease;
}
.search-box-home input:focus {
  outline: none;
  border-color: var(--md-accent-fg-color);
  box-shadow: 0 0 0 4px var(--mz-glow-color);
}
.search-box-home input::placeholder {
  color: var(--md-default-fg-color--light);
}
.search-hint {
  text-align: center;
  font-size: 0.8rem;
  color: var(--md-default-fg-color--lighter);
  margin-top: 0.5rem;
}
</style>

# 🚀 MuzOps Learning Zone

<p class="hero-subtitle">
  Personal knowledge base for Kubernetes, DevOps, Python, and Cloud Engineering. 
  Learning in public, one note at a time.
</p>

<!-- Search Box -->
<div class="search-box-home">
  <input type="text" placeholder="🔍 Search notes... (or press /)" onclick="document.querySelector('.md-search__input').focus();" readonly>
</div>
<p class="search-hint">Press <kbd>/</kbd> anywhere to search • <kbd>h</kbd> for home • <kbd>t</kbd> toggle theme</p>

---

## 📊 Knowledge Stats

<div class="stats-grid">
  <div class="stat-card">
    <div class="stat-number">25+</div>
    <div class="stat-label">Pages</div>
  </div>
  <div class="stat-card">
    <div class="stat-number">6</div>
    <div class="stat-label">Topics</div>
  </div>
  <div class="stat-card">
    <div class="stat-number">5</div>
    <div class="stat-label">Python Phases</div>
  </div>
  <div class="stat-card">
    <div class="stat-number">2</div>
    <div class="stat-label">Sources</div>
  </div>
</div>

---

## 📚 Browse by Source

<div class="grid cards" markdown>

-   :material-pencil:{ .lg .middle } __Self-Written Notes__

    ---

    Original content written directly in GitHub — Kubernetes Operators, Python roadmap, exercises, and more.
    
    **Latest:** Python Roadmap with 5 phases
    
    [:octicons-arrow-right-24: Browse Self Notes](self/index.md)

-   :material-note-text:{ .lg .middle } __Notion Imports__

    ---

    Notes imported from Notion workspace — Kubernetes, Kafka, Helm, Istio, Keycloak, and networking.
    
    **Topics:** 5 main categories
    
    [:octicons-arrow-right-24: Browse Notion Notes](notion/index.md)

</div>

---

## 🔥 Popular Topics

<div class="grid cards" markdown>

-   :material-kubernetes:{ .lg .middle } __Kubernetes__

    ---

    K8s fundamentals, operators, Helm charts, Istio service mesh, and network security policies.

    [:octicons-arrow-right-24: Explore K8s](notion/kubernetes.md)

-   :material-apache-kafka:{ .lg .middle } __Apache Kafka__

    ---

    Event streaming with Kafka, AWS MSK, Schema Registry, and CP architecture patterns.

    [:octicons-arrow-right-24: Explore Kafka](notion/kafka.md)

-   :material-language-python:{ .lg .middle } __Python Roadmap__

    ---

    Structured 5-phase learning path from foundations to advanced Python for DevOps.

    [:octicons-arrow-right-24: Start Learning](self/roadmap/python-roadmap/README.md)

-   :material-cog:{ .lg .middle } __K8s Operators__

    ---

    Building custom Kubernetes controllers, CRDs, and operator patterns.

    [:octicons-arrow-right-24: Learn Operators](self/kubernetes_operators/kubernetes_operator.md)

-   :fontawesome-solid-ship:{ .lg .middle } __Helm Charts__

    ---

    Package management for Kubernetes, Helm plugins, and upgrade strategies.

    [:octicons-arrow-right-24: Explore Helm](notion/kubernetes/helm.md)

-   :material-shield-lock:{ .lg .middle } __Network Security__

    ---

    Istio service mesh, mTLS, network policies, and security best practices.

    [:octicons-arrow-right-24: Learn Security](notion/kubernetes/network-security.md)

</div>

---

## 🐍 Python Learning Progress

<div class="progress-container">
  <div class="progress-bar">
    <div class="progress-fill" style="width: 20%;"></div>
  </div>
  <div class="progress-label">
    <span>Phase 1: Foundations</span>
    <span>1 of 5 phases</span>
  </div>
</div>

<div class="grid cards" markdown>

-   :material-check-circle:{ .lg .middle style="color: #00c853;" } __Phase 1: Foundations__

    ---

    Python basics, data types, control flow, functions — **In Progress**

    [:octicons-arrow-right-24: View Phase 1](self/roadmap/python-roadmap/phase-1-foundations.md)

-   :material-circle-outline:{ .lg .middle } __Phase 2: Data Handling__

    ---

    File I/O, JSON/YAML, APIs, error handling

    [:octicons-arrow-right-24: View Phase 2](self/roadmap/python-roadmap/phase-2-data-handling.md)

-   :material-circle-outline:{ .lg .middle } __Phase 3: OOP Patterns__

    ---

    Classes, inheritance, design patterns

    [:octicons-arrow-right-24: View Phase 3](self/roadmap/python-roadmap/phase-3-oop-patterns.md)

-   :material-circle-outline:{ .lg .middle } __Phase 4: Cloud DevOps__

    ---

    AWS SDK, Kubernetes client, Terraform

    [:octicons-arrow-right-24: View Phase 4](self/roadmap/python-roadmap/phase-4-cloud-devops.md)

</div>

---

## 🕐 Recently Visited

<div id="recent-pages" class="recent-grid">
  <em>Loading your recently visited pages...</em>
</div>

---

## 🔗 Quick Links

<div class="grid cards" markdown>

-   :octicons-tag-24:{ .lg .middle } __Browse by Tags__

    ---

    Find notes by topic tags

    [:octicons-arrow-right-24: View Tags](tags.md)

-   :octicons-mark-github-24:{ .lg .middle } __GitHub Repo__

    ---

    View source and contribute

    [:octicons-arrow-right-24: Open GitHub](https://github.com/muzakkirsaifi123/learning_sbs)

</div>

---

<div style="text-align: center; color: var(--md-default-fg-color--light); font-size: 0.9rem; margin-top: 2rem;">
  Made with ❤️ using MkDocs Material • Last updated: {{ git.short_commit }} 
</div>
