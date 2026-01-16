import { DrupalJsonApiParams } from "drupal-jsonapi-params"

// A helper function to build params for a resource type.
export function getParams(
  name: string,
  mode: string = null,
  options: { term?: string, limit?: number } = {}
): DrupalJsonApiParams {
  const params = new DrupalJsonApiParams()
  const { term, limit } = options;

  name = mode ? `${name}--${mode}` : name

  if (name === "node--page") {
    return params
      .addInclude([
        "field_media_image.field_media_image",
        "field_attorney_image.field_media_image",
      ])
      .addFields("node--page", [
        "title",
        "body",
        "path",
        "metatag",
        "field_subtitle",
        "field_media_image",
        "image_style_uri",
        "field_attorney_profile",
        "field_attorney_email",
        "field_attorney_email_disclaimer",
        "field_attorney_image",
        "status"])
      .addFields("media--image", ["field_media_image"])
      .addFields("file--file", ["uri", "meta.uri", "image_style_uri", "resourceIdObjMeta"])
      .addFilter("status", "1")
  }

 /* 
  * Get attorney profile pages
  */ 

  if (name === "node--page--by-attorney") {
    return params
      .addInclude(["field_media_image.field_media_image"])
      .addInclude(["field_attorney_image.field_media_image"])
      .addFilter("status", "1")
      .addFilter("field_attorney_profile", "1")
      .addFields("node--page", ["title", "body", "path", "status", "field_subtitle", "field_media_image", "field_attorney_image"])
      .addFields("media--image", ["field_media_image"])
      .addFields("file--file", ["uri", "meta.uri", "image_style_uri", "resourceIdObjMeta"])
      .addSort("field_weight", "ASC")
  }

  if (name === "node--article") {
    return params
      .addInclude([
        "uid.user_picture",
        "field_documents.field_media_document",
        "field_topics",
        "field_area",
        "field_industry",
        "field_agency",
      ])
      .addFields("node--article", [
        "title",
        "status",
        "path",
        "body",
        "created",
        "uid",
        "drupal_internal__nid",
        "metatag",
        "field_topics",
        "field_area",
        "field_industry",
        "field_agency",
        "field_documents",
      ])
      .addFields("taxonomy_term--topics", ["name", "path"])
      .addFields("taxonomy_term--industries", ["name", "path"])
      .addFields("taxonomy_term--agencies", ["name", "path"])
      .addFields("taxonomy_term--practice-areas", ["name", "path"])
      .addFields("media--document", ["field_media_document", "name"])
      .addFields("file--file", ["uri", "resourceIdObjMeta"])
      .addFilter("status", "1")
      .addSort("created", "DESC")
  }

  if (name === "node--outcome") {
    return params
      .addInclude([
        "uid",
        "field_documents.field_media_document",
        "field_topics",
        "field_area",
        "field_industry",
        "field_agency",
      ])
      .addFields("node--outcome", [
        "title",
        "status",
        "path",
        "body",
        "created",
        "drupal_internal__nid",
        "uid",
        "metatag",
        "field_topics",
        "field_area",
        "field_industry",
        "field_agency",
        "field_documents",
      ])
      .addFields("taxonomy_term--topics", ["name", "path"])
      .addFields("taxonomy_term--industries", ["name", "path"])
      .addFields("taxonomy_term--agencies", ["name", "path"])
      .addFields("taxonomy_term--practice-areas", ["name", "path"])
      .addFields("media--document", ["field_media_document", "name"])
      .addFields("file--file", ["uri", "resourceIdObjMeta"])
      .addFilter("status", "1")
      .addSort("created", "DESC")
  }

  if (name === "node--faq") {
    return params
      .addInclude([
        "uid.user_picture",
        "field_topics",
        "field_area",
        "field_industry",
        "field_agency",
      ])
      .addFields("node--faq", [
        "title",
        "status",
        "path",
        "body",
        "created",
        "uid",
        "drupal_internal__nid",
        "metatag",
        "field_topics",
        "field_area",
        "field_industry",
        "field_agency",
      ])
      .addFields("taxonomy_term--topics", ["name", "path"])
      .addFields("taxonomy_term--industries", ["name", "path"])
      .addFields("taxonomy_term--agencies", ["name", "path"])
      .addFields("taxonomy_term--practice-areas", ["name", "path"])
      .addFilter("status", "1")
      .addSort("created", "DESC")
  }

  /**
   * Get menus
   */

  if (name === "menu_link_content--menu_link_content") {
    return params.addFields("menu_link_content--menu_link_content", [
      "title,url",
    ])
  }

  /**
   * Get content by id
   */

  if (name === "node--page--by-id") {
    return params
      .addFilter("status", "1")
      .addFilter("id", term)
      .addFields("node--page", ["title", "body", "status"]);
  }

  /**
   * Content by term
   */

  function getContentByTopic(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_topics.id", term, "IN")
      .addSort("changed", "desc")
      .addInclude([
        "field_industry", "resourceIdObjMeta",
      ])
      .addFields("taxonomy_term--industries", ["name", "path"])
      .addPageLimit(20)
      .getQueryObject();
  }

  if (name === "node--article--by-topic") {
    return getContentByTopic(params, term);
  }

  if (name === "node--outcome--by-topic") {
    return getContentByTopic(params, term);
  }

  if (name === "node--faq--by-topic") {
    return getContentByTopic(params, term);
  }

  function getContentByIndustry(params, term, limit = 20) {
    return params
      .addFilter("status", "1")
      .addFilter("field_industry.id", term)
      .addSort("created", "DESC")
      .addInclude([
        "field_topics",
      ])
      .addFields("taxonomy_term--topics", ["name", "path"])
      .addPageLimit(limit)
      .getQueryObject();
  }

  if (name === "node--article--by-industry") {
    return getContentByIndustry(params, term, limit);
  }

  if (name === "node--outcome--by-industry") {
    return getContentByIndustry(params, term, limit);
  }

  if (name === "node--faq--by-industry") {
    return getContentByIndustry(params, term, limit);
  }

  function getContentByAgency(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_agency.id", term, "IN")
      .addSort("created", "desc")
      .addInclude([
        "field_topics",
        "field_industry",
      ])
      .addFields("taxonomy_term--topics", ["name", "path"])
      .addFields("taxonomy_term--industries", ["name", "path"])
      .addPageLimit(20)
      .getQueryObject();
  }

  if (name === "node--article--by-agency") {
    return getContentByAgency(params, term);
  }

  if (name === "node--outcome--by-agency") {
    return getContentByAgency(params, term);
  }

  if (name === "node--faq--by-agency") {
    return getContentByAgency(params, term);
  }

  function getContentByPracticeArea(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_area.id", term)
      .addSort("created", "desc")
      .addInclude([
        "field_topics",
        "field_industry",
      ])
      .addFields("taxonomy_term--topics", ["name", "path"])
      .addFields("taxonomy_term--industries", ["name", "path"])
      .addPageLimit(20)
      .getQueryObject();
  }

  if (name === "node--article--by-practice-area") {
    return getContentByPracticeArea(params, term);
  }

  if (name === "node--outcome--by-practice-area") {
    return getContentByPracticeArea(params, term);
  }

  if (name === "node--faq--by-practice-area") {
    return getContentByPracticeArea(params, term);
  }

  /**
   * Taxonomy vocabularies
   */

  if (name === "taxonomy_term--agencies") {
    return params
      .addInclude([
        "field_feature_image.field_media_image",
      ])
      .addFields("taxonomy_term--agencies", [
        "name",
        "path",
        "drupal_internal__tid",
        "field_body",
        "field_feature_image"
      ])
      .addFields("media--image", ["field_media_image"])
      .addFields("file--file", ["uri", "meta.uri", "image_style_uri", "resourceIdObjMeta"])
      .addSort("name")
      .addFilter("status", "1")
  }

  if (name === "taxonomy_term--industries") {
    return params
      .addInclude([
        "field_feature_image.field_media_image",
      ])
      .addFields("taxonomy_term--industries", [
        "name",
        "path",
        "drupal_internal__tid",
        "field_body",
        "field_subtitle",
        "field_feature_image"
      ])
      .addFields("media--image", ["field_media_image"])
      .addFields("file--file", ["uri", "meta.uri", "image_style_uri", "resourceIdObjMeta"])
      .addSort("weight")
      .addFilter("status", "1")
  }

  if (name === "taxonomy_term--practice_areas") {
    return params
      .addInclude([
        "field_feature_image.field_media_image",
      ])
      .addFields("taxonomy_term--practice_areas",[
        "name",
        "path",
        "drupal_internal__tid",
        "field_body",
        "field_feature_image"
        ])
    .addFields("media--image", ["field_media_image"])
      .addFields("file--file", ["uri", "meta.uri", "image_style_uri", "resourceIdObjMeta"])
    .addSort("name")
    .addFilter("status", "1")
  }

  if (name === "taxonomy_term--topics") {
    return params
      .addFields("taxonomy_term--topics", [
        "name",
        "path",
        "status",
        "drupal_internal__tid",
        "field_body",
        "field_subtitle"
      ])
      .addSort("name")
      .addFilter("status", "1")
  }

  /**
   * Related terms
   */
  if (name === "taxonomy_term--agencies--by-industry") {
    return getAgenciesByIndustry(params, term);
  }

  function getAgenciesByIndustry(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_industry.id", term)
      .addFields("taxonomy_term--agencies", ["name", "path"])
      .addSort("name")
      .addPageLimit(100)
      .getQueryObject()
  }

  if (name === "taxonomy_term--topics--by-industry") {
    return getTopicsByIndustry(params, term);
  }

  function getTopicsByIndustry(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_industry.id", term)
      .addSort("name")
      .addPageLimit(100)
      .getQueryObject()
  }

  if (name === "taxonomy_term--agencies--by-practicearea") {
    return getAgenciesByPracticeArea(params, term);
  }

  function getAgenciesByPracticeArea(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_practice_area.id", term)
      .addFields("taxonomy_term--agencies", ["name", "path"])
      .addSort("name")
      .addPageLimit(100)
      .getQueryObject()
  }

  if (name === "taxonomy_term--topics--by-practicearea") {
    return getTopicsByPracticeArea(params, term);
  }

  function getTopicsByPracticeArea(params, term) {
    return params
      .addFilter("status", "1")
      .addFilter("field_practice_area.id", term)
      .addSort("name")
      .addPageLimit(100)
      .getQueryObject()
  }

}

