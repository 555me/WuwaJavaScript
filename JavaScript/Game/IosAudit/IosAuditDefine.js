"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.IosAuditSetting = exports.IosAuditDefine = void 0;
const InputModel_1 = require("../Input/InputModel"),
    AutoAttachDefine_1 = require("../Module/AutoAttach/AutoAttachDefine"),
    NpcIconDefine_1 = require("../Module/NPC/NpcIconDefine"),
    RoleDefine_1 = require("../Module/RoleUi/RoleDefine"),
    CharacterGlideComponent_1 = require("../NewWorld/Character/Common/Component/CharacterGlideComponent"),
    CharacterSplineMoveComponent_1 = require("../NewWorld/Character/Common/Component/CharacterSplineMoveComponent"),
    RenderConfig_1 = require("../Render/Config/RenderConfig"),
    PreloadConstants_1 = require("../World/Controller/PreloadConstants");
class IosAuditDefine {}(exports.IosAuditDefine = IosAuditDefine)
.CommonMajorPaths = ["/Game/Aki/Data/Fight/CDT_CommonBulletData.CDT_CommonBulletData",
    "/Game/Aki/Data/Fight/DT_CommonHitEffect.DT_CommonHitEffect", "/Game/Aki/Character/Vision/DT_Vision.DT_Vision",
    "/Game/Aki/Data/Fight/DT_Common_Role_SkillInfo.DT_Common_Role_SkillInfo",
    "/Game/Aki/Data/Fight/DT_Common_Monster_SkillInfo.DT_Common_Monster_SkillInfo",
    "/Game/Aki/Data/Fight/DT_Common_Vision_SkillInfo.DT_Common_Vision_SkillInfo",
    "/Game/Aki/Data/Fight/CDT_CharacterFightInfo.CDT_CharacterFightInfo",
    "/Game/Aki/Data/Fight/DT_CaughtInfo.DT_CaughtInfo",
    "/Game/Aki/Data/Fight/DA_DefaultBulletConfig.DA_DefaultBulletConfig", "/Game/Aki/Data/Fight/DT_QteTag.DT_QteTag"
], IosAuditDefine.CommonOtherPaths = ["/Game/Aki/UI/UIResources/UiFight/Atlas/SP_FightPutong.SP_FightPutong",
    "/Game/Aki/Character/BaseCharacter/Abilities/GA/GA_Base.GA_Base_C",
    "/Game/Aki/Effect/UI/Niagaras/Common/NS_Fx_LGUI_FightQTE_001.NS_Fx_LGUI_FightQTE_001",
    "/Game/Aki/Effect/UI/Niagaras/Common/NS_Fx_LGUI_FightQTE_002.NS_Fx_LGUI_FightQTE_002",
    "/Game/Aki/Effect/MaterialController/Common/DA_Fx_Character_ChangeRole.DA_Fx_Character_ChangeRole",
    "/Game/Aki/Effect/BluePrint/BP_FX_Common/BP_Fx_Scanning.BP_Fx_Scanning_C",
    "/Game/Aki/Effect/BluePrint/BP_FX_Common/BP_Fx_Control_Obj.BP_Fx_Control_Obj_C",
    "/Game/Aki/Data/Fight/BulletCampAsset/DT_AllBulletCampAsset.DT_AllBulletCampAsset",
    "/Game/Aki/Data/Fight/BulletDataAsset/DT_AllBulletLogicTypeNew.DT_AllBulletLogicTypeNew",
    "/Game/Aki/Data/Fight/CommonGB/DT_AllKuroBpDataGroup.DT_AllKuroBpDataGroup",
    "/Game/Aki/Effect/Niagara/NI_Common/NS_Fx_Control_Obj_Beam.NS_Fx_Control_Obj_Beam",
    "/Game/Aki/Effect/MaterialController/Common/DA_Fx_HuluWarning.DA_Fx_HuluWarning",
    "/Game/Aki/Data/Fight/UI/DT_PanelQte.DT_PanelQte", "/Game/Aki/Data/Qte/DT_CommonQte.DT_CommonQte",
    "/Game/Aki/Data/Qte/DT_BattleQte.DT_BattleQte",
    "/Game/Aki/UI/Framework/PredefColor/DT_PredefColor.DT_PredefColor",
    "/Game/Aki/Effect/MaterialController/Common/DA_Fx_UIChangeRole.DA_Fx_UIChangeRole",
    "/Game/Aki/TypeScript/Game/Render/Scene/Item/SceneInteractionActor.SceneInteractionActor_C", RenderConfig_1
    .RenderConfig.CharMaterialContainerDataPath, RenderConfig_1.RenderConfig.EmptyMaterialPath, RoleDefine_1
    .UI_ABP_PATH, NpcIconDefine_1.HEADSTATE_SCALE_CURVE_PATH, NpcIconDefine_1.DIALOG_SCALE_CURVE_PATH,
    AutoAttachDefine_1.INERTIA_CURVE_PATH, AutoAttachDefine_1.VELOCITY_CURVE_PATH, AutoAttachDefine_1
    .BOUNDARY_CURVE_PATH, PreloadConstants_1.ACC_LERP_CURVE_PATH, PreloadConstants_1.SWIM_ACCELERATOR_CURVE_PATH,
    PreloadConstants_1.SWIM_ROTATOR_CURVE_PATH, PreloadConstants_1.BASE_MOVE_INHERIT_CURVE_PATH,
    CharacterSplineMoveComponent_1.CharacterSplineMoveComponent.DaPath, PreloadConstants_1
    .ANGLE_TO_STEP_FREQUENCY_CURVE_PATH, PreloadConstants_1.ANGLE_TO_STEP_LENGTH_CURVE_PATH, PreloadConstants_1
    .BATTLE_SETTLEMENT_TIME_SCALE_CURVE_PATH, CharacterGlideComponent_1.SOAR_CONFIG_BASE_PATH,
    CharacterGlideComponent_1.SOAR_CAMERA_SHAKE_PATH, CharacterGlideComponent_1.SOAR_CAMERA_SHAKE_CURVE_PATH,
    CharacterGlideComponent_1.SOAR_AUTO_FLIGHT_PATH, InputModel_1.INPUT_COMMAND_TRANSFORM_DT_PATH
], IosAuditDefine.DataTablePaths = new Map([
    [0, "/Game/Aki/Data/Entity/CDT_ModelConfig.CDT_ModelConfig"],
    [1, "/Game/Aki/Data/Fight/DT_EntityProperty.DT_EntityProperty"],
    [2, "/Game/Aki/Character/Monster/Common/Data/DT_AiWeaponSocket.DT_AiWeaponSocket"],
    [3, "/Game/Aki/Data/Role/DT_RoleQualityInfo.DT_RoleQualityInfo"],
    [4, "/Game/Aki/GamePlay/Cipher/DT_SCipherGameplay.DT_SCipherGameplay"],
    [5, "/Game/Aki/Data/Condition/DT_ConditionGroup.DT_ConditionGroup"],
    [8, "/Game/Aki/Data/Fight/DT_HitMapping.DT_HitMapping"],
    [9, "/Game/Aki/Data/Interaction/CDT_InteractionConfigs.CDT_InteractionConfigs"],
    [10, "/Game/Aki/Data/Manipulate/Item/DT_Manipulate_Item.DT_Manipulate_Item"],
    [11, "/Game/Aki/Data/Manipulate/Precast/DT_Manipulate_Precast.DT_Manipulate_Precast"],
    [12, "/Game/Aki/Data/Parkour/DT_Parkour.DT_Parkour"],
    [13, "/Game/Aki/Data/Scene3DUI/DT_SceneDecorativeUI.DT_SceneDecorativeUI"],
    [14, "/Game/Aki/Data/Scene3DUI/DT_SceneUITag.DT_SceneUITag"],
    [15, "/Game/Aki/Data/Server/DT_ServerInfo.DT_ServerInfo"],
    [16,
    "/Game/Aki/Data/UiCameraAnimation/DT_UiCameraAnimationBlendSettings.DT_UiCameraAnimationBlendSettings"],
    [17, "/Game/Aki/Data/UiCameraAnimation/DT_UiCameraSetting.DT_UiCameraSetting"],
    [18, "/Game/Aki/Character/Vision/DT_Vision.DT_Vision"],
    [19, "/Game/Aki/Data/UiRoleCamera/DT_UiRoleCameraSettings.DT_UiRoleCameraSettings"],
    [20, "/Game/Aki/Data/UiRoleCamera/DT_UiRoleCameraOffsetSettings.DT_UiRoleCameraOffsetSettings"],
    [6, "/Game/Aki/Character/Role/Common/Data/DT/DT_Footprint.DT_Footprint"],
    [7, "/Game/Aki/Character/Role/Common/Data/DT/DT_CharacterFootprint.DT_CharacterFootprint"],
    [22, "/Game/Aki/Data/GaCha/GachaWeaponTransform.GachaWeaponTransform"],
    [23, "/Game/Aki/Data/Camera/DT_FightSettlementCamera.DT_FightSettlementCamera"],
    [24, "/Game/Aki/Data/Fight/DT_InputCommandTransform.DT_InputCommandTransform"],
    [25, "/Game/Aki/Data/Camera/DT_FreeCameraConfigList.DT_FreeCameraConfigList"],
    [26,
    "/Game/Aki/Data/UiCameraAnimation/DT_UiCameraFightPhotographSetting.DT_UiCameraFightPhotographSetting"],
    [27, "/Game/Aki/Data/Level/Destructible/DestructibleTable.DestructibleTable"],
    [28, "/Game/Aki/Data/Character/DT_GameplayABPConfig.DT_GameplayABPConfig"],
    [29, "/Game/Aki/Data/Entity/CDT_DecorationConfig.CDT_DecorationConfig"]
]), IosAuditDefine.CommonEffectPaths = ["/Game/Aki/Data/Camera/DA_FightCameraConfig.DA_FightCameraConfig",
    "/Game/Aki/Data/Fight/BulletDataAsset/DA_CommonBullet.DA_CommonBullet",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_WeaponEnd.DA_Fx_Group_WeaponEnd",
    "/Game/Aki/Effect/EffectGroup/R2T1JinxiMd20011/DA_Fx_Group_R1s_Shoudao.DA_Fx_Group_R1s_Shoudao",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_ChangeRole.DA_Fx_Group_ChangeRole",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_ChangeRoleStart.DA_Fx_Group_ChangeRoleStart",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Control_Obj_Hand.DA_Fx_Group_Control_Obj_Hand",
    "/Game/Aki/Effect/DataAsset/Niagara/BigWorld/DA_Fx_Animal_Vanish.DA_Fx_Animal_Vanish",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_XieZou_Qidong00.DA_Fx_Group_XieZou_Qidong00",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_XieZou_Gaowen00.DA_Fx_Group_XieZou_Gaowen00",
    "/Game/Aki/Effect/MaterialController/Common/DA_Fx_HuluStart.DA_Fx_HuluStart",
    "/Game/Aki/Effect/MaterialController/Common/DA_Fx_TimeFreeze_LimitDodge.DA_Fx_TimeFreeze_LimitDodge",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Press_Smoke.DA_Fx_Group_Press_Smoke",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Hook_Miaodian_Lock.DA_Fx_Group_Hook_Miaodian_Lock",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_Hook_Miaodian_LockDown.DA_Fx_Group_Hook_Miaodian_LockDown",
    "/Game/Aki/Effect/EffectGroup/Common/DA_Fx_Group_ChangeRole_Play.DA_Fx_Group_ChangeRole_Play"
];
class IosAuditSetting {
    constructor() {
        this.AssetsToInclude = void 0
    }
}
exports.IosAuditSetting = IosAuditSetting;
//# sourceMappingURL=IosAuditDefine.js.map
