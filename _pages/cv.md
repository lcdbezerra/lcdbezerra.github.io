---
# layout: archive
layout: default
title: "CV"
permalink: /cv/
# author_profile: true
redirect_from:
  - /resume
# This page only forwards to the PDF. Left alone, it navigates away before the
# async count.js at the end of <body> runs, so the visit is never recorded.
# Turn off the automatic count; the script below counts, then redirects.
goatcounter:
  no_onload: true
---

{% include base_path %}

{% comment %}
  layout: compress collapses this script onto one line in production builds:
  use /* */ comments only, and end every statement with a semicolon.
{% endcomment %}
<noscript><meta http-equiv="refresh" content="0; url={{ base_path }}/files/cv.pdf"></noscript>
<script>
  (function () {
    var cv = "{{ base_path }}/files/cv.pdf";
    var gone = false;
    function go() {
      if (gone) { return; }
      gone = true;
      /* replace(), not href: Back skips this page instead of bouncing to the PDF again. */
      window.location.replace(cv);
    }
    function countThenGo() {
      /* count() queues the hit with navigator.sendBeacon, which outlives the navigation. */
      window.goatcounter.count();
      go();
    }
    if (window.goatcounter && window.goatcounter.count) { countThenGo(); return; }
    /* count.js loads later. Its load/error events do not bubble, but they pass
       through document in the capture phase, so listen there. */
    function onScript(e) {
      if (!e.target.hasAttribute || !e.target.hasAttribute("data-goatcounter")) { return; }
      if (e.type === "load" && window.goatcounter && window.goatcounter.count) { countThenGo(); } else { go(); }
    }
    document.addEventListener("load", onScript, true);
    document.addEventListener("error", onScript, true);
    /* count.js slow or hanging: do not hold the visitor hostage to analytics. */
    setTimeout(go, 1500);
  })();
</script>

<p>If you are not redirected automatically, <a href="{{ base_path }}/files/cv.pdf">click here to view the CV</a>.</p>

<!--

Education
======
* Ph.D in Version Control Theory, GitHub University, 2018 (expected)
* M.S. in Jekyll, GitHub University, 2014
* B.S. in GitHub, GitHub University, 2012

Work experience
======
* Spring 2024: Academic Pages Collaborator
  * GitHub University
  * Duties includes: Updates and improvements to template
  * Supervisor: The Users

* Fall 2015: Research Assistant
  * GitHub University
  * Duties included: Merging pull requests
  * Supervisor: Professor Hub

* Summer 2015: Research Assistant
  * GitHub University
  * Duties included: Tagging issues
  * Supervisor: Professor Git
  
Skills
======
* Skill 1
* Skill 2
  * Sub-skill 2.1
  * Sub-skill 2.2
  * Sub-skill 2.3
* Skill 3

Publications
======
  <ul>{% for post in site.publications reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
  
Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
Service and leadership
======
* Currently signed in to 43 different slack teams

-->
