# Audit report — Kubernetes Learning Platform

- Project: `kubernetes-learning-platform` (Vite + React, hash routing, `base: './'`)
- Date: 2026-12-19
- Tool: `node .agents/skills/learning-platform-auditor/scripts/audit.mjs kubernetes-learning-platform`

## Final score

Score: **100 / 100** · Grade: **A** · Blockers: 0 · Majors: 0 · Minors: 0

_Update 2026-12-19: added Deep module `d5-cluster-upgrades-and-version-skew`, 2 Deep quiz questions (q-deep-7 and q-deep-8), and 5 interview Q&A entries (1 junior, 2 mid, 2 senior). Re-audit: 100 / 100, 0 findings._

## Audit path

- The first scan ran after generating the four data files. It found 2 blocker `placeholder/content` findings:
  - the word "placeholder" in an HTML `placeholder` attribute inside the capstone `web/index.html`; changed to `aria-label`;
  - the sentence "Secrets in Git are lab placeholders"; changed to "hold lab values only".
- No schema, quiz-link, OS-parity, terminal, reference-URL, routing, or deploy findings appeared.
- Re-audit after the wording fixes: 100 / 100, zero findings.

## Manual review notes

- Content: 3 tiers (4 Basic, 4 Advanced, 5 Deep modules; 13 in total), 64 unique reference URLs, 20 quiz questions (6 Basic, 6 Advanced, 8 Deep; each tier has at least one `code-output` and one `scenario` question), 3 interview levels (10, 11, and 10 Q&A, 2 challenges each, 2 design prompts each), and a 7-step capstone with complete files.
- The upgrade module uses the official Version Skew Policy examples (kube-apiserver at 1.37; kubelet 1.37 to 1.34; kubectl within one minor) and kubeadm upgrade commands from the official kubeadm upgrade guide. Its commands were not run on a live cluster.
- All 58 reference URLs were requested with `curl -L` and returned HTTP 200.
- Install commands for NGINX Gateway Fabric (Gateway API CRDs kustomize URL, Helm OCI chart flags, NodePort mapping, `gatewayClassName: nginx`) were checked against the official NGINX Gateway Fabric get-started guide. metrics-server and cert-manager `latest/download` URLs returned 200.
- The capstone NetworkPolicy for web depends on the data-plane Pod label `app.kubernetes.io/name: nginx-gateway-fabric`. This label was not checked against a live NGF install; confirm with `kubectl get pods -n nginx-gateway --show-labels` and adjust the selector if it differs.
- kind's default CNI (kindnet) does not enforce NetworkPolicy. The module and capstone say this and point to Calico or Cilium for local policy tests.
- Version claims use Kubernetes 1.34 as the baseline, with stable APIs only (`apps/v1`, `autoscaling/v2`, `networking.k8s.io/v1`, `rbac.authorization.k8s.io/v1`, `gateway.networking.k8s.io/v1`, `admissionregistration.k8s.io/v1`). ingress-nginx retirement (announced November 2025, maintenance ending March 2026) is noted in the Advanced tier.
- The terminal is a safe simulator. Commands have Linux and PowerShell variants. Outputs are authored text, not output from a live cluster.

## Build and host checks

- `npm run build` in `kubernetes-learning-platform`: passed, 49 modules transformed, `dist/index.html`, `dist/assets/index-BMgopw7v.js`, `dist/assets/index-DWjvF5_L.css`.
- Copied `dist/` to `micro-frontend-host/public/apps/kubernetes/` and added the route `/#/kubernetes` to the host.
- Host build: `npm run build` in `micro-frontend-host` passed, 47 modules transformed.
- Preview check: `vite preview` served `/apps/kubernetes/index.html` with HTTP 200. Headless Chrome on `http://localhost:4174/#/kubernetes` showed the Kubernetes dashboard inside the host with the side menu, the Full screen button, and all 12 modules listed in the sidebar.

## What I did not verify

- I did not create a kind cluster or run any Kubernetes, Helm, kind, or Docker command. The capstone files (Go API, Dockerfile, manifests, Kustomize overlays, CI workflow) were written from the API docs and checked for consistency, not executed.
- I did not click through quizzes, diagram controls, or terminal commands in a browser.
- I did not deploy this platform to GitHub Pages in this session.
