---
layout: research
permalink: /
title: About Me
redirect_from:
  - /about/
  - /about.html
---
{% assign profile = site.data.profile %}
<div class="overview">
  <section class="introduction">
    <img class="study" src="{{ '/images/building-study.webp' | relative_url }}" width="400" height="300" alt="">
    <div class="intro-copy">
      <h1>About Me</h1>
      {% for paragraph in profile.about %}
        {{ paragraph | markdownify }}
      {% endfor %}
    </div>
  </section>
  <section class="interests">
    <h2>Research interests</h2>
    <ul class="topics">
      {% for topic in profile.research_interests %}
        <li>{{ topic | escape }}</li>
      {% endfor %}
    </ul>
  </section>
  {% assign selected = profile.publications | where: 'category', 'international_journal' | where: 'selected', true | sort: 'year' | reverse %}
  {% if selected.size > 0 %}
  <section class="section">
    <header class="section-head">
      <h2>Selected publications</h2>
      <a href="{{ '/publications/' | relative_url }}">All publications</a>
    </header>
    {% for entry in selected %}{% include paper.html paper=entry featured=true %}{% endfor %}
  </section>
  {% include citation.html %}
  {% endif %}
  {% if profile.honors.size > 0 %}
  <section class="section">
    <header class="section-head">
      <h2>Recent honors</h2>
      <a href="{{ '/honors/' | relative_url }}">All honors</a>
    </header>
    {% for honor in profile.honors limit:3 %}
      <article class="highlight">
        <div class="period">{{ honor.date | default: honor.year }}</div>
        <div>
          <h3><a href="{{ '/honors/' | relative_url }}#award-{{ honor.publication_id | default: forloop.index }}">{{ honor.cv_title | default: honor.title }}</a></h3>
          <p>{{ honor.event | default: honor.proceedings }}</p>
          {% if honor.topic and honor.publication_id %}<a class="highlight-topic" href="{{ '/publications/' | relative_url }}#{{ honor.publication_id }}">{{ honor.topic }}</a>{% endif %}
        </div>
      </article>
    {% endfor %}
  </section>
  {% endif %}
  <section class="section">
    <header class="section-head">
      <h2>Research projects</h2>
      <a href="{{ '/research-projects/' | relative_url }}">All projects</a>
    </header>
    {% assign projects = profile.projects | sort: 'sort_date' | reverse %}
    {% for project_item in projects limit:2 %}{% include project-summary.html project=project_item preview=true %}{% endfor %}
  </section>
  <section class="section">
    <header class="section-head"><h2>Education</h2></header>
    {% for item in profile.education %}
      <article class="line-item">
        <div class="period">{{ item.period }}</div>
        <div>
          <h3>{{ item.degree }}</h3>
          <p>{{ item.institution }}{% if item.advisor %} (Advisor: {{ item.advisor }}){% endif %}</p>
          {% if item.thesis %}<p class="thesis">Thesis: <i>{{ item.thesis }}</i></p>{% endif %}
        </div>
      </article>
    {% endfor %}
  </section>
  {% for group in profile.activities %}
  <section class="section">
    <header class="section-head"><h2>{{ group.category }}</h2></header>
    {% for item in group.items %}
      <article class="line-item">
        <div class="period">{{ item.year }}</div>
        <div><h3>{{ item.title }}</h3><p>{{ item.description }}</p></div>
      </article>
    {% endfor %}
  </section>
  {% endfor %}
</div>
