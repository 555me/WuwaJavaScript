"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FightPhotoConditionData = exports.PhotoTabDetailPanelMap = exports.DEFAULT_SHARE_HEIGHT = exports.DEFAULT_SHARE_WIDTH = exports.ignoreTouchTag = exports.PHOTOGRAPH_CAMERA_BLEND_OUT = exports.FIRST_SHARE_DROP_ID = exports.DEFAULT_LOD_BIAS = exports.MAX_LOD_BIAS = exports.MIN_HIGH_RES_MULTIPLIER = exports.MAX_HIGH_RES_MULTIPLIER = exports.SCREEN_SHOT_TEXTURE_SCALE = exports.SPAWN_SOCKET_NAME = exports.MAX_TOUCH_MOVE_DIFFERENCE = exports.MIN_TOUCH_MOVE_DIFFERENCE = exports.DEFAULT_APERTURE = exports.DEFAULT_FOCAL_LENTGH = exports.DEFAULT_MANUAL_FOCUS_DISTANCE = exports.ENV_TIME_MAX = exports.ENV_TIME_MIN = exports.DEFAULT_PHOTO_LIGHT_ID = exports.FILTER_DEFAULT_STRENGTH = exports.FILTER_MAX_STREGNTH = exports.FILTER_MIN_STRENGTH = exports.DEFAULT_FILTER_CONFIGID = exports.MAX_DISTANCE_VALUE = exports.MAX_FOV = exports.MIN_FOV = exports.DEFAULT_FOV = void 0;
const ue_1 = require("ue");
PhotoCharacterPanel_1 = require("./MainView/DetailPanels/Character/PhotoCharacterPanel");
PhotoDecorationPanel_1 = require("./MainView/DetailPanels/Decoration/PhotoDecorationPanel");
PhotoEnvironmentPanel_1 = require("./MainView/DetailPanels/Environment/PhotoEnvironmentPanel");
PhotoFilterPanel_1 = require("./MainView/DetailPanels/Filter/PhotoFilterPanel");
PhotoLightPanel_1 = require("./MainView/DetailPanels/Light/PhotoLightPanel");
PhotoSettingPanel_1 = require("./MainView/DetailPanels/Setting/PhotoSettingPanel");
exports.DEFAULT_FOV = 60;
exports.MIN_FOV = 30;
exports.MAX_FOV = 90;
exports.MAX_DISTANCE_VALUE = 9999999;
exports.DEFAULT_FILTER_CONFIGID = 1;
exports.FILTER_MIN_STRENGTH = 0;
exports.FILTER_MAX_STREGNTH = 100;
exports.FILTER_DEFAULT_STRENGTH = 100;
exports.DEFAULT_PHOTO_LIGHT_ID = 1;
exports.ENV_TIME_MIN = 0;
exports.ENV_TIME_MAX = 24;
exports.DEFAULT_MANUAL_FOCUS_DISTANCE = 300;
exports.DEFAULT_FOCAL_LENTGH = 35;
exports.DEFAULT_APERTURE = 0;
exports.MIN_TOUCH_MOVE_DIFFERENCE = -5e4;
exports.MAX_TOUCH_MOVE_DIFFERENCE = 5e4;
exports.SPAWN_SOCKET_NAME = new ue_1.FName("HitCase");
exports.SCREEN_SHOT_TEXTURE_SCALE = 1.5;
exports.MAX_HIGH_RES_MULTIPLIER = 4;
exports.MIN_HIGH_RES_MULTIPLIER = 1;
exports.MAX_LOD_BIAS = -7;
exports.DEFAULT_LOD_BIAS = 0;
exports.FIRST_SHARE_DROP_ID = 90005;
exports.PHOTOGRAPH_CAMERA_BLEND_OUT = .5;
exports.ignoreTouchTag = new ue_1.FName("IgnoreTouch");
exports.DEFAULT_SHARE_WIDTH = 1750;
exports.DEFAULT_SHARE_HEIGHT = 986;
exports.PhotoTabDetailPanelMap = new Map([[1, () => new PhotoSettingPanel_1.PhotoSettingPanel], [2, () => new PhotoFilterPanel_1.PhotoFilterPanel], [3, () => new PhotoLightPanel_1.PhotoLightPanel], [4, () => new PhotoEnvironmentPanel_1.PhotoEnvironmentPanel], [5, () => new PhotoCharacterPanel_1.PhotoCharacterPanel], [6, () => new PhotoDecorationPanel_1.PhotoDecorationPanel]]);
class FightPhotoConditionData
{
    constructor(e, t)
    {
        this.Text = e;
        this.ConditionType = t
    }
}
exports.FightPhotoConditionData = FightPhotoConditionData;
//# sourceMappingURL=PhotographDefine.js.map
