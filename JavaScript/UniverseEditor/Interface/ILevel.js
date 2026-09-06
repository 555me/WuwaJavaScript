"use strict";

function isWpContentPath(e)
{
    return e.startsWith(exports.WP_LEVEL_CONTENT_PATH_PREFIX)
}
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ENTITY_DEPLOY_SUB_LEVEL_TAG = exports.TEMPLATE_LEVELID = exports.isWpContentPath = exports.LEGACY_NOT_WP_LEVELID = exports.LEGACY_WP_LEVELID = exports.WP_LEVEL_CONTENT_PATH_PREFIX = exports.AKI_WORLD_WP_TEST_FOR_DESIGNER_LEVELID = exports.AKI_WORLD_USE_CASE_TEST_LEVELID = exports.AKI_WORLD_WP_TEST_LEVELID = exports.AKI_WORLD_LEVELID = void 0;
exports.AKI_WORLD_LEVELID = 8;
exports.AKI_WORLD_WP_TEST_LEVELID = 100;
exports.AKI_WORLD_USE_CASE_TEST_LEVELID = 110;
exports.AKI_WORLD_WP_TEST_FOR_DESIGNER_LEVELID = 97;
exports.WP_LEVEL_CONTENT_PATH_PREFIX = "Aki/Map/Level/WP/";
exports.LEGACY_WP_LEVELID = new Set([exports.AKI_WORLD_LEVELID, exports.AKI_WORLD_WP_TEST_LEVELID, exports.AKI_WORLD_USE_CASE_TEST_LEVELID, exports.AKI_WORLD_WP_TEST_FOR_DESIGNER_LEVELID]);
exports.LEGACY_NOT_WP_LEVELID = new Set([799]);
exports.isWpContentPath = isWpContentPath;
exports.TEMPLATE_LEVELID = 41;
exports.ENTITY_DEPLOY_SUB_LEVEL_TAG = ["Gameplay", "Audio", "Quest", "NPC", "VehicleTestLevel"];
//# sourceMappingURL=ILevel.js.map
