'use strict';

/**
 * Starter awards (data/awards/starter-awards.json). Created once, on the
 * first boot that finds the Award collection empty; after that the admin
 * owns the list, so edits and deletions are never undone by a restart.
 * Badges are left empty for upload in the admin.
 */

const UID = 'api::award.award';

module.exports = ({ strapi }) => ({
  /**
   * @param {Array<{name: string, slug: string, issuer?: string, description?: string, url?: string}>} starters
   * @returns {Promise<{created: number, skipped: boolean}>}
   */
  async seedIfEmpty(starters) {
    const existing = await strapi.documents(UID).count({});
    if (existing > 0) return { created: 0, skipped: true };

    let created = 0;
    for (const award of starters) {
      await strapi.documents(UID).create({
        data: {
          name: award.name,
          slug: award.slug,
          issuer: award.issuer ?? null,
          description: award.description ?? null,
          url: award.url ?? null,
        },
      });
      created += 1;
    }
    return { created, skipped: false };
  },
});
