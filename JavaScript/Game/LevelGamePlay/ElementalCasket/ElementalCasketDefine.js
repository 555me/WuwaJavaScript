"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SEGMENT_SAMPLE_SIZE_RATIO = exports.SEGMENT_SAMPLE_MAX_STEP = exports.SEGMENT_SAMPLE_MIN_STEP = exports.SHAPE_INFO_PRECISION = exports.ELEMENTAL_FIELD_DEBUG_TEXT_DURATION = exports.elementalFieldDetectableDebugTextColor = exports.elementalFieldDetectorDebugTextColor = exports.elementalFieldDetectableDebugColor = exports.elementalFieldDetectorDebugColor = exports.SNAPSHOT_DEBUG_DRAW_CONE_SIDES = exports.SNAPSHOT_DEBUG_DRAW_SPHERE_SEGMENTS = exports.activeVolumeDebugDrawColor = exports.snapshotDebugDrawColor = exports.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS = exports.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION = exports.ELEMENTAL_FIELD_VOLUME_KEY = exports.ELEMENTAL_FIELD_GRAPH_DEBUG_KEY = exports.ELEMENTAL_CASKET_DEBUG_KEY = exports.PROFILE_CONE_TRACE = exports.ELEMENTAL_FIELD_CAMERA_BLOCK_APPLY_BATCH = exports.ELEMENTAL_FIELD_CAMERA_BLOCK_TICK_INTERVAL = exports.elementalFieldCameraBlockElementalType = exports.elementalFieldCameraBlockChannel = exports.ELEMENTAL_FIELD_EFFECT_MAX_ACTIVATE_COUNT_DEFAULT = exports.ELEMENTAL_FIELD_EFFECT_MAX_ACTIVATE_COUNT_ID = exports.ELEMENTAL_FIELD_NIAGARA_STATIC_MESH_OVERRIDE_NAME = exports.ELEMENTAL_FIELD_NIAGARA_ASSET_PATH = exports.PARAM_CONE_AXIS = exports.PARAM_CONE_APEX = exports.PARAM_CONE_HEIGHT = exports.PARAM_CONE_HALF_ANGLE = exports.PARAM_CONE_ENABLE = exports.PARAM_SPHERE_CENTER = exports.PARAM_SPHERE_RADIUS = exports.PARAM_SPHERE_ENABLE = exports.MAX_SPHERE_COUNT = exports.MIN_CONE_HEIGHT = exports.coneTraceCollisionChannel = exports.coneTraceChannel = exports.CONE_TRACE_SPHERE_RADIUS = exports.MONSTER_DETECTABLE_QUERY_MASK = exports.SCNE_ITEM_DETECTABLE_QUERY_MASK = exports.SCENE_ITEM_FIELD_QUERY_MASK = exports.PLAYER_DETECTABLE_QUERY_MASK = exports.PLAYER_FIELD_QUERY_MASK = exports.monsterDetectableChannel = exports.sceneItemDetectableChannel = exports.sceneItemFieldChannel = exports.playerDetectableChannel = exports.playerFieldChannel = void 0;
exports.blockElementalTagList = exports.inFightAllowElementalTagList = exports.bossCustomElementalFieldTag = exports.PLAYER_ELEMENTAL_FIELD_BURST = exports.sceneItemFieldOpenedKeys = exports.sceneItemFieldLocationKeys = exports.sceneItemFieldRadiusKeys = exports.SCENE_ITEM_FIELD_RENDER_MASK_INTERVAL_MS = exports.SCENE_ITEM_FIELD_RENDER_MASK_MAX_COUNT = exports.ElementalCoreData = exports.REFRESH_INTERVAL_MS = void 0;
const UE = require("ue");
QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine");
exports.playerFieldChannel = QueryTypeDefine_1.KuroCollisionChannel.KuroTrigger;
exports.playerDetectableChannel = QueryTypeDefine_1.KuroCollisionChannel.PawnPlayer;
exports.sceneItemFieldChannel = QueryTypeDefine_1.KuroCollisionChannel.Bullet;
exports.sceneItemDetectableChannel = QueryTypeDefine_1.KuroCollisionChannel.WorldStatic;
exports.monsterDetectableChannel = QueryTypeDefine_1.KuroCollisionChannel.PawnMonster;
exports.PLAYER_FIELD_QUERY_MASK = 1 << exports.sceneItemDetectableChannel | 1 << exports.monsterDetectableChannel;
exports.PLAYER_DETECTABLE_QUERY_MASK = 1 << exports.sceneItemFieldChannel;
exports.SCENE_ITEM_FIELD_QUERY_MASK = 1 << exports.playerDetectableChannel | 1 << exports.sceneItemDetectableChannel;
exports.SCNE_ITEM_DETECTABLE_QUERY_MASK = 1 << exports.playerFieldChannel | 1 << exports.sceneItemFieldChannel;
exports.MONSTER_DETECTABLE_QUERY_MASK = 1 << exports.playerFieldChannel;
exports.CONE_TRACE_SPHERE_RADIUS = 3;
exports.coneTraceChannel = QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock;
exports.coneTraceCollisionChannel = QueryTypeDefine_1.KuroCollisionChannel.AcrossBlock;
exports.MIN_CONE_HEIGHT = 1;
exports.MAX_SPHERE_COUNT = 3;
exports.PARAM_SPHERE_ENABLE = ["InfluenceSphere0_Enable", "InfluenceSphere1_Enable", "InfluenceSphere2_Enable"];
exports.PARAM_SPHERE_RADIUS = ["InfluenceSphere0_Radius", "InfluenceSphere1_Radius", "InfluenceSphere2_Radius"];
exports.PARAM_SPHERE_CENTER = ["InfluenceSphere0_Center", "InfluenceSphere1_Center", "InfluenceSphere2_Center"];
exports.PARAM_CONE_ENABLE = "InfluenceCone_Enable";
exports.PARAM_CONE_HALF_ANGLE = "InfluenceCone_HalfAngle";
exports.PARAM_CONE_HEIGHT = "Range";
exports.PARAM_CONE_APEX = "LightPos";
exports.PARAM_CONE_AXIS = "LightDir";
exports.ELEMENTAL_FIELD_NIAGARA_ASSET_PATH = "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/3_7MSTL/DA_Fx_Sl2_3_7_Huoxia.DA_Fx_Sl2_3_7_Huoxia";
exports.ELEMENTAL_FIELD_NIAGARA_STATIC_MESH_OVERRIDE_NAME = "StaticMesh";
exports.ELEMENTAL_FIELD_EFFECT_MAX_ACTIVATE_COUNT_ID = "ElementalFieldEffectMaxActivateCount";
exports.ELEMENTAL_FIELD_EFFECT_MAX_ACTIVATE_COUNT_DEFAULT = 5;
exports.elementalFieldCameraBlockChannel = QueryTypeDefine_1.KuroCollisionChannel.Camera;
exports.elementalFieldCameraBlockElementalType = "关卡.Common.匣子元素.火";
exports.ELEMENTAL_FIELD_CAMERA_BLOCK_TICK_INTERVAL = 4;
exports.ELEMENTAL_FIELD_CAMERA_BLOCK_APPLY_BATCH = 4;
exports.PROFILE_CONE_TRACE = "ElementalFieldConeTrace";
exports.ELEMENTAL_CASKET_DEBUG_KEY = "ElementalCasket";
exports.ELEMENTAL_FIELD_GRAPH_DEBUG_KEY = "ElementalFieldGraph";
exports.ELEMENTAL_FIELD_VOLUME_KEY = "ElementalFieldVolume";
exports.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION = .2;
exports.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS = 1;
exports.snapshotDebugDrawColor = new UE.LinearColor(0, 1, .5, 1);
exports.activeVolumeDebugDrawColor = new UE.LinearColor(1, .5, 0, 1);
exports.SNAPSHOT_DEBUG_DRAW_SPHERE_SEGMENTS = 16;
exports.SNAPSHOT_DEBUG_DRAW_CONE_SIDES = 16;
exports.elementalFieldDetectorDebugColor = new UE.Color(255, 64, 0, 255);
exports.elementalFieldDetectableDebugColor = new UE.Color(0, 255, 128, 255);
exports.elementalFieldDetectorDebugTextColor = new UE.LinearColor(1, .25, 0, 1);
exports.elementalFieldDetectableDebugTextColor = new UE.LinearColor(0, 1, .5, 1);
exports.ELEMENTAL_FIELD_DEBUG_TEXT_DURATION = 5;
exports.SHAPE_INFO_PRECISION = 1;
exports.SEGMENT_SAMPLE_MIN_STEP = 8;
exports.SEGMENT_SAMPLE_MAX_STEP = 64;
exports.SEGMENT_SAMPLE_SIZE_RATIO = .5;
exports.REFRESH_INTERVAL_MS = 200;
class ElementalCoreData
{
    constructor(e, t, r, o, s, p)
    {
        this.FoundationPbDataId = e;
        this.SourcePbDataId = t;
        this.ElementalBoxId = r;
        this.ElementalType = o;
        this.CoreState = s;
        this.CoreResourcePath = p
    }
}
exports.ElementalCoreData = ElementalCoreData;
exports.SCENE_ITEM_FIELD_RENDER_MASK_MAX_COUNT = 2;
exports.SCENE_ITEM_FIELD_RENDER_MASK_INTERVAL_MS = 100;
exports.sceneItemFieldRadiusKeys = ["SceneItemFirstFieldRadius", "SceneItemSecondFieldRadius"];
exports.sceneItemFieldLocationKeys = ["SceneItemFirstFieldLocation", "SceneItemSecondFieldLocation"];
exports.sceneItemFieldOpenedKeys = ["SceneItemFirstFieldOpened", "SceneItemSecondFieldOpened"];
exports.PLAYER_ELEMENTAL_FIELD_BURST = 5e3;
exports.bossCustomElementalFieldTag = 1565612966;
exports.inFightAllowElementalTagList = [exports.bossCustomElementalFieldTag, 790853003];
exports.blockElementalTagList = [-1254507003, 525255941, -2027866845];
//# sourceMappingURL=ElementalCasketDefine.js.map
