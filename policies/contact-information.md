---
permalink: /policies/contact-information
layout: texte
title: Coordonnées
description: "Coordonnées et identité de l'éditeur du site featclub.fr."
---
{%- assign studio = site.data.studio %}
**FEATCLUB**  
{{ studio.adresse.rue }}  
{{ studio.adresse.code_postal }} {{ studio.adresse.ville }}, {{ studio.adresse.pays }}

**Numéro SIRET** : {{ studio.siret }}

**E-mail** : [{{ studio.email }}](mailto:{{ studio.email }})

**Responsable de publication** : {{ studio.societe }}

**Hébergeur** : {{ studio.hebergeur }}
