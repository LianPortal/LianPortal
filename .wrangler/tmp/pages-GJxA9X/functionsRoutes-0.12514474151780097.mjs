import { onRequestPost as __api_analyze_job_js_onRequestPost } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\analyze-job.js"
import { onRequestDelete as __api_auth_js_onRequestDelete } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\auth.js"
import { onRequestGet as __api_auth_js_onRequestGet } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\auth.js"
import { onRequestPost as __api_auth_js_onRequestPost } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\auth.js"
import { onRequestDelete as __api_job_images_js_onRequestDelete } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\job-images.js"
import { onRequestGet as __api_job_images_js_onRequestGet } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\job-images.js"
import { onRequestPost as __api_job_images_js_onRequestPost } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\job-images.js"
import { onRequestDelete as __api_jobs_js_onRequestDelete } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\jobs.js"
import { onRequestGet as __api_jobs_js_onRequestGet } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\jobs.js"
import { onRequestPatch as __api_jobs_js_onRequestPatch } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\jobs.js"
import { onRequestPost as __api_jobs_js_onRequestPost } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\jobs.js"
import { onRequestPost as __api_register_js_onRequestPost } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\register.js"
import { onRequestDelete as __api_team_js_onRequestDelete } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\team.js"
import { onRequestGet as __api_team_js_onRequestGet } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\team.js"
import { onRequestPost as __api_team_js_onRequestPost } from "C:\\Users\\USER\\OneDrive\\Desktop\\LP\\functions\\api\\team.js"

export const routes = [
    {
      routePath: "/api/analyze-job",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_analyze_job_js_onRequestPost],
    },
  {
      routePath: "/api/auth",
      mountPath: "/api",
      method: "DELETE",
      middlewares: [],
      modules: [__api_auth_js_onRequestDelete],
    },
  {
      routePath: "/api/auth",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_auth_js_onRequestGet],
    },
  {
      routePath: "/api/auth",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_auth_js_onRequestPost],
    },
  {
      routePath: "/api/job-images",
      mountPath: "/api",
      method: "DELETE",
      middlewares: [],
      modules: [__api_job_images_js_onRequestDelete],
    },
  {
      routePath: "/api/job-images",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_job_images_js_onRequestGet],
    },
  {
      routePath: "/api/job-images",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_job_images_js_onRequestPost],
    },
  {
      routePath: "/api/jobs",
      mountPath: "/api",
      method: "DELETE",
      middlewares: [],
      modules: [__api_jobs_js_onRequestDelete],
    },
  {
      routePath: "/api/jobs",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_jobs_js_onRequestGet],
    },
  {
      routePath: "/api/jobs",
      mountPath: "/api",
      method: "PATCH",
      middlewares: [],
      modules: [__api_jobs_js_onRequestPatch],
    },
  {
      routePath: "/api/jobs",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_jobs_js_onRequestPost],
    },
  {
      routePath: "/api/register",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_register_js_onRequestPost],
    },
  {
      routePath: "/api/team",
      mountPath: "/api",
      method: "DELETE",
      middlewares: [],
      modules: [__api_team_js_onRequestDelete],
    },
  {
      routePath: "/api/team",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_team_js_onRequestGet],
    },
  {
      routePath: "/api/team",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_team_js_onRequestPost],
    },
  ]