# ADR: Industrial Skeuomorphism Visual System

**Status:** Implemented and pending production verification.

## Context

TES already exposes an approved public information architecture, source-controlled engineering copy, reviewed project assets, a quote handoff workflow, and responsive route templates. The requested work changes the visual language only. The industrial brief calls for a tactile, light-mode control-panel experience based on top-left lighting, physical controls, recessed fields, technical metadata, restrained safety-orange emphasis, and mechanical component details.

## Decision

The public site now uses a shared light chassis system with `#e0e5ec` as the working surface, `#f0f2f5` for raised panels, `#d1d9e6` for recessed elements, charcoal ink, and `#ff4757` for conversion and operational emphasis. Inter is used for readable content and display hierarchy; JetBrains Mono is reserved for labels, controls, and data-like metadata. The retained `light` and `dark` root classes intentionally resolve to the same light visual tokens so saved legacy state cannot produce a second, unapproved palette.

Reusable controls provide pressed-state shadow inversion, project/service/form modules receive panel elevation plus noninteractive screw details, the shared header uses a compact mechanical status label, and enquiry fields are visibly recessed. Existing media, copy, internal routes, project records, responsive breakpoints, accessibility labels, reduced-motion rules, and form behavior are not changed.

## Boundaries

This decision is presentation-only. It does not claim operational status, create project evidence, alter engineering services, modify public testimonials, change quote delivery, or introduce new assets. Dark technical media panels remain only where they preserve legibility for existing imagery and output displays.

## Verification Plan

Run type checking and Vitest, inspect Home, Services, Projects, Project detail, and Contact at desktop and mobile widths, and confirm no horizontal overflow, visible focus treatment, readable form states, direct route availability, preserved quote controls, and reduced-motion behavior before permanent publication.

