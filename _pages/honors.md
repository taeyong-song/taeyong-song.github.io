---
layout: research
title: Honors
permalink: /honors/
---
<div class="award-list">
  {% for honor in site.data.profile.honors %}
  <article class="award" id="award-{{ honor.publication_id | default: forloop.index }}">
    <span class="medal">{% include research-icon.html name="award" %}</span>
    <div>
      <div class="kicker">{{ honor.date | default: honor.year }}{% if honor.event %} <span>·</span> {{ honor.event }}{% endif %}</div>
      <h2>{{ honor.cv_title | default: honor.title }}{% if honor.cv_title %} <span lang="ko">{{ honor.title }}</span>{% endif %}</h2>
      <p lang="ko">{{ honor.proceedings }}</p>
      <div class="tools">
        {% if honor.publication_id %}<a href="{{ '/publications/' | relative_url }}#{{ honor.publication_id }}">{% include research-icon.html name="link" %} View paper</a>{% endif %}
        {% if honor.certificate_url %}<a href="{{ honor.certificate_url | relative_url }}" target="_blank" rel="noopener">{% include research-icon.html name="file" %} Certificate (PDF)</a>{% endif %}
      </div>
    </div>
  </article>
  {% endfor %}
</div>
