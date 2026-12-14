---
layout: research
title: Research Projects
permalink: /research-projects/
---
{% assign projects = site.data.profile.projects | sort: "sort_date" | reverse %}
<div class="project-list">
  {% for item in projects %}
    {% assign year = item.sort_date | date: '%Y' %}
    {% if year != previous_year %}<h2>{{ year }}</h2>{% endif %}
    {% include project-summary.html project=item %}
    {% assign previous_year = year %}
  {% endfor %}
</div>
