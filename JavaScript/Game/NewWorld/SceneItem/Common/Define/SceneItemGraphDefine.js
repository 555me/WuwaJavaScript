"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.selectAwayDirColor = exports.selectPickedColor = exports.selectInvalidColor = exports.selectValidColor = exports.DEBUG_DRAW_SELECT_TEXT_Z_OFFSET = exports.DEBUG_DRAW_SELECT_AWAY_DIR_LENGTH = exports.DEBUG_DRAW_SELECT_ARROW_SIZE = exports.DEBUG_DRAW_SELECT_NODE_RADIUS = exports.DEBUG_DRAW_SELECT_DURATION = exports.textColor = exports.edgeColor = exports.nodeColor = exports.DEBUG_DRAW_TEXT_Z_OFFSET = exports.DEBUG_DRAW_LINE_THICKNESS = exports.DEBUG_DRAW_NODE_SEGMENTS = exports.DEBUG_DRAW_NODE_RADIUS = exports.DEBUG_DRAW_PERSISTENT_DURATION = exports.graph3dEffectPathMap = exports.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY = exports.SCENE_ITEM_GRAPH_DEBUG_KEY = void 0;
const UE = require("ue");
IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent");
exports.SCENE_ITEM_GRAPH_DEBUG_KEY = "SceneItemGraphComponent";
exports.SCENE_ITEM_GRAPH_EFFECT_DEBUG_KEY = "SceneItemGraphEffectComponent";
exports.graph3dEffectPathMap = {
    [IComponent_1.EGraph3dEffectType.FireBoxFish]: "/Game/Aki/Effect/EffectGroup/BigWorld/3_7MSTL/DA_Fx_Group_Sl2_MSTL_WenHuoChi_Line.DA_Fx_Group_Sl2_MSTL_WenHuoChi_Line"
};
exports.DEBUG_DRAW_PERSISTENT_DURATION = 1e8;
exports.DEBUG_DRAW_NODE_RADIUS = 25;
exports.DEBUG_DRAW_NODE_SEGMENTS = 12;
exports.DEBUG_DRAW_LINE_THICKNESS = 3;
exports.DEBUG_DRAW_TEXT_Z_OFFSET = 40;
exports.nodeColor = new UE.LinearColor(0, 1, 0, 1);
exports.edgeColor = new UE.LinearColor(0, 1, 1, 1);
exports.textColor = new UE.LinearColor(1, 1, 1, 1);
exports.DEBUG_DRAW_SELECT_DURATION = 5;
exports.DEBUG_DRAW_SELECT_NODE_RADIUS = 35;
exports.DEBUG_DRAW_SELECT_ARROW_SIZE = 100;
exports.DEBUG_DRAW_SELECT_AWAY_DIR_LENGTH = 200;
exports.DEBUG_DRAW_SELECT_TEXT_Z_OFFSET = 70;
exports.selectValidColor = new UE.LinearColor(0, .3, 1, 1);
exports.selectInvalidColor = new UE.LinearColor(1, 0, 0, 1);
exports.selectPickedColor = new UE.LinearColor(1, 1, 0, 1);
exports.selectAwayDirColor = new UE.LinearColor(1, 0, 1, 1);
//# sourceMappingURL=SceneItemGraphDefine.js.map
