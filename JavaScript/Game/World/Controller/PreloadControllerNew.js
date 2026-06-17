"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PreloadControllerNew = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    CharacterPreloadById_1 = require("../../../Core/Define/ConfigQuery/CharacterPreloadById"),
    GameplayCueById_1 = require("../../../Core/Define/ConfigQuery/GameplayCueById"),
    PlotAudioById_1 = require("../../../Core/Define/ConfigQuery/PlotAudioById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    StatSeconds_1 = require("../../../Core/Performance/StatSeconds"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    BaseConfigController_1 = require("../../../Launcher/BaseConfig/BaseConfigController"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    InputModel_1 = require("../../Input/InputModel"),
    IosAuditController_1 = require("../../IosAudit/IosAuditController"),
    IosAuditDefine_1 = require("../../IosAudit/IosAuditDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    AutoAttachDefine_1 = require("../../Module/AutoAttach/AutoAttachDefine"),
    ConfirmBoxDefine_1 = require("../../Module/ConfirmBox/ConfirmBoxDefine"),
    NpcIconDefine_1 = require("../../Module/NPC/NpcIconDefine"),
    PlotAudioModel_1 = require("../../Module/Plot/PlotAudioModel"),
    RoleDefine_1 = require("../../Module/RoleUi/RoleDefine"),
    CharacterGlideComponent_1 = require("../../NewWorld/Character/Common/Component/CharacterGlideComponent"),
    CharacterSplineMoveComponent_1 = require("../../NewWorld/Character/Common/Component/CharacterSplineMoveComponent"),
    PreloadDefine_1 = require("../../Preload/PreloadDefine"),
    RenderConfig_1 = require("../../Render/Config/RenderConfig"),
    GameModePromise_1 = require("../Define/GameModePromise"),
    PreloadConstants_1 = require("./PreloadConstants"),
    commonMajorPaths = ["/Game/Aki/Data/Fight/CDT_CommonBulletData.CDT_CommonBulletData",
        "/Game/Aki/Data/Fight/DT_CommonHitEffect.DT_CommonHitEffect", "/Game/Aki/Character/Vision/DT_Vision.DT_Vision",
        "/Game/Aki/Data/Fight/DT_Common_Role_SkillInfo.DT_Common_Role_SkillInfo",
        "/Game/Aki/Data/Fight/DT_Common_Monster_SkillInfo.DT_Common_Monster_SkillInfo",
        "/Game/Aki/Data/Fight/DT_Common_Vision_SkillInfo.DT_Common_Vision_SkillInfo",
        "/Game/Aki/Data/Fight/CDT_CharacterFightInfo.CDT_CharacterFightInfo",
        "/Game/Aki/Data/Fight/DT_CaughtInfo.DT_CaughtInfo",
        "/Game/Aki/Data/Fight/DA_DefaultBulletConfig.DA_DefaultBulletConfig", "/Game/Aki/Data/Fight/DT_QteTag.DT_QteTag"
    ],
    commonOtherPaths = ["/Game/Aki/UI/UIResources/UiFight/Atlas/SP_FightPutong.SP_FightPutong",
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
    ],
    commonEffectPaths = ["/Game/Aki/Data/Camera/DA_FightCameraConfig.DA_FightCameraConfig",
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
    ],
    NEED_PRELOAD_DISTANCE = 4e6,
    CHARACTER_PREFIX_PATH = "/Game/Aki/Character/",
    animSequenceBasesRef = (0, puerts_1.$ref)(UE.NewArray(UE.AnimSequenceBase)),
    animNotifyEventsRef = (0, puerts_1.$ref)(UE.NewArray(UE.AnimNotifyEvent)),
    animationAssetSetRef = (0, puerts_1.$ref)(UE.NewSet(UE.AnimationAsset)),
    animBuffList = new Array,
    COMMON_STATE_MACHINE = "SM_Common";
class PreloadControllerNew extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return !!this.Spr()
        }
        static Spr() {
            var o = ModelManager_1.ModelManager.PreloadModelNew;
            if (PublicUtil_1.PublicUtil.UseDbConfig()) {
                var e = o.GetCommonSkillPreloadData();
                if (!e?.length) return !1;
                for (const n of e) {
                    var t = new PreloadDefine_1.AssetElement(void 0);
                    this.ypr(n, t), o.AddCommonSkill(n.Id, n.HasMontagePath, t)
                }
            } else {
                var r = UE.KuroStaticLibrary.GetFilesRecursive(o.CommonSkillJsonExportPath, "*", !0, !1);
                for (let e = 0; e < r.Num(); ++e) {
                    var a = r.Get(e),
                        i = (0, puerts_1.$ref)("");
                    if (UE.KuroStaticLibrary.LoadFileToString(i, a), !(i = (0, puerts_1.$unref)(i))
                        ?.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 加载文件失败", [
                        "path", a
                    ]), !1;
                    i = JSON.parse(i);
                    if (!i) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                        "[预加载] 序列化skillAssetRecord失败", ["path", a]), !1;
                    a = new PreloadDefine_1.AssetElement(void 0);
                    this.ypr(i.AssetRecord, a), o.AddCommonSkill(i.SkillId, i.HasMontagePath, a)
                }
            }
            return !0
        }
        static async DoPreload(e) {
            let o = !1;
            var t = ModelManager_1.ModelManager.GameModeModel,
                e = (t.PreloadCommonProfiler.Restart(), BaseConfigController_1.BaseConfigController
                    .GetIosAuditFirstDownloadTipWithSkip() && await IosAuditController_1.IosAuditController
                    .PreloadIosAudit(), await this.Tpr(e)),
                t = (t.PreloadCommonProfiler.Stop(), e || (o = !0), ModelManager_1.ModelManager.GameModeModel
                    .PreloadEntitiesProfiler.Restart(), await this.Wfr(ModelManager_1.ModelManager.GameModeModel
                        .PreloadEntitiesProfiler));
            return ModelManager_1.ModelManager.GameModeModel.PreloadEntitiesProfiler.Stop(), !(o = t ? o : !0)
        }
        static async Tpr(e) {
            let o = !1;
            var t = await this.Kfr(),
                t = (t || (o = !0), ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Preload", 4, "[预加载] 预加载公共主要资源结果", ["Success", t]), await this
                    .Lpr());
            return t || (o = !0), ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && Log_1.Log
            .CheckInfo() && Log_1.Log.Info("Preload", 4, "[预加载] 预加载公共次要资源结果", ["Success", t]), e(o), !0
        }
        static async Kfr() {
            var e = ModelManager_1.ModelManager.PreloadModelNew,
                o = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip();
            for (const t of o ? IosAuditDefine_1.IosAuditDefine.CommonMajorPaths : commonMajorPaths) e
                .CommonAssetElement.AddOther(t);
            for (const r of (o ? IosAuditDefine_1.IosAuditDefine.DataTablePaths : DataTableUtil_1.dataTablePaths)
                    .values()) e.CommonAssetElement.AddOther(r);
            o = new GameModePromise_1.GameModePromise;
            return this.LoadAssetAsync(e.CommonAssetElement, 101, !0, o), o.Promise
        }
        static async Lpr() {
            var e = ModelManager_1.ModelManager.PreloadModelNew,
                o = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip();
            for (const t of o ? IosAuditDefine_1.IosAuditDefine.CommonEffectPaths : commonEffectPaths) e
                .CommonAssetElement.AddEffect(t);
            for (const r of o ? IosAuditDefine_1.IosAuditDefine.CommonOtherPaths : commonOtherPaths) e
                .CommonAssetElement.AddOther(r);
            BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip() || this.Dpr(e
                .CommonAssetElement, COMMON_STATE_MACHINE);
            o = new GameModePromise_1.GameModePromise;
            return this.LoadAssetAsync(e.CommonAssetElement, 101, !0, o), o.Promise
        }
        static async Wfr(e) {
            const o = ModelManager_1.ModelManager.PreloadModelNew;
            var t = ModelManager_1.ModelManager.CreatureModel.GetAllEntities();
            if (0 === t.length) return !1;
            var r = Vector_1.Vector.Create(ModelManager_1.ModelManager.GameModeModel.BornLocation),
                a = Vector_1.Vector.Create(),
                i = new Array;
            for (const d of t) {
                var n = d.Entity.GetComponent(0);
                d.IsInit || n.GetLoading() || n.GetRemoveState() || n.GetEntityType() === Protocol_1.Aki.Protocol
                    .kks.Proto_Custom || n.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_PlayerEntity || (n
                        .GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Player || (n = n.GetLocation(), a.X =
                            n.X, a.Y = n.Y, a.Z = n.Z, Vector_1.Vector.DistSquared(r, a) <= NEED_PRELOAD_DISTANCE)
                        ) && (i.push(d), o.AddNeedWaitEntity(d.Id))
            }
            let l = i.length;
            if (ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Preload", 4, "[预加载] 批量预加载实体:开始", ["当前实体总数", t.length], ["需要预加载的实体个数", l]), 0 === l)
            return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 需要预加载的实体数量为0"), !1;
            var _, s = new Array;
            for (const u of i) {
                const c = u.Entity.GetComponent(0);
                u.IsInit || c.GetLoading() || (ControllerHolder_1.ControllerHolder.CreatureController
                    .CheckEnableEntityLog(u) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 4,
                        "[预加载] 预加载单个实体:开始", ["CreatureDataId", c.GetCreatureDataId()], ["PbDataId", c
                            .GetPbDataId()
                        ], ["Reason", "PreloadController.PreloadEntities"], ["Count", l]), _ = this
                    .PreloadEntity(u, e, e => {
                        l--, ControllerHolder_1.ControllerHolder.CreatureController.CheckEnableEntityLog(
                            u) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Preload", 4, "[预加载] 预加载实体:结束", [
                                "CreatureDataId", c.GetCreatureDataId()
                            ], ["PbDataId", c.GetPbDataId()], ["预加载结果", e], ["调用代码位置",
                                "PreloadController.PreloadEntities"
                            ], ["Count", l]), o.RemoveNeedWaitEntity(u.Id)
                    }), s.push(_))
            }
            let f = !0;
            for (const C of await Promise.all(s)) 2 === C && (f = !1);
            return ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Preload", 4, "[预加载] 批量预加载实体:结束", ["预加载结果", f]), f
        }
        static async PreloadEntity(e, o, t) {
            const r = ModelManager_1.ModelManager.PreloadModelNew;
            var a = new CustomPromise_1.CustomPromise;
            const i = e.Entity.GetComponent(0);
            if (i.GetRemoveState()) return t?.(4), 4;
            if (e.IsInit) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                "[预加载] 实体重复预加载，因为这个实体handle.IsInit为true"), t?.(2), 2;
            if (i.GetPreloadFinished()) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                "[预加载] 实体重复预加载，creatureDataComponent.GetPreloadFinished()为true"), t?.(2), 2;
            var n = StatSeconds_1.StatSecondsAccumulator.Create(
                `CreatureDataId:${i.GetCreatureDataId()}, PbDataId:` + i.GetPbDataId());
            if (n.Start(), i.GetEntityType() === Protocol_1.Aki.Protocol.kks.Proto_Custom) return i
                .SetPreloadFinished(!0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .PreloadEntityFinished, e), t?.(3), n.Stop(), 3;
            let l = void 0,
                _ = void 0,
                s = void 0,
                f = void 0,
                d = void 0,
                u = (o && (l = o.CreateChild(`预加载实体, CreatureDataId:${i.GetCreatureDataId()}, PbDataId:` + i
                        .GetPbDataId(), !0), _ = l.CreateChild("预加载实体主要资源", !0), s = l.CreateChild("预加载技能资源", !
                        0), f = l.CreateChild("预加载子弹资源", !0), d = l.CreateChild("预加载实体固有资源", !0)), l?.Start(), r
                    .GetEntityAssetElement(i.GetCreatureDataId()));
            if (u) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 实体重复预加载"), t?.(2), l
            ?.Stop(), n.Stop(), 2;
            (u = new PreloadDefine_1.EntityAssetElement(e))
            .LoadState = 0, u.Promise = a.Promise, u.AddCallback(t), u.MainAsset.AddObjectCallback = (e, o) => {
                u && 4 === u.LoadState || r.HoldPreloadObject.AddEntityAsset(i.GetCreatureDataId(), e)
            };
            var o = e.Entity.GetComponent(1),
                c = i.GetModelConfig();
            if (o?.SetupReplacement(c, u), r.AddEntityAsset(i.GetCreatureDataId(), u), i.ModelBlueprintPath) {
                o = i.GetPbEntityInitData();
                let e = void 0;
                if (o && (e = (0, IComponent_1.getComponent)(o.ComponentsData, "ModelComponent")), !this.Svl(u
                        .MainAsset, e)) return t?.(2), l?.Stop(), n.Stop(), 2
            } else if (!this.CollectAssetByModelId(u, i.GetModelId())) return t?.(2), l?.Stop(), n.Stop(), 2;
            i.IsAutoRole() && (o = i.GetAutoRoleConfig()
                ?.Id) && (t = CharacterPreloadById_1.configCharacterPreloadById.GetConfig(o)) && this.ypr(t, u
                .MainAsset), _?.Start();
            var o = new GameModePromise_1.GameModePromise,
                C = (ModelManager_1.ModelManager.PreloadModelNew?.EnablePreloadLog && Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Preload", 4, "[预加载] 开始预加载主要资源", ["CreatureDataId", u?.CreatureDataComponent
                        ?.GetCreatureDataId()
                    ], ["EntityId", e.Entity?.Id], ["ModelId", i?.GetModelId()], ["Dis", c?.描述], ["BP", c?.蓝图
                        .ToAssetPathName()
                    ], ["\nAssets", "\n" + Array.from(u.MainAsset.AssetPathSet)
                        .map(e => "" + e)
                        .join("\n")
                    ]), BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip()),
                t = (this.LoadAssetAsync(u.MainAsset, u.LoadPriority, !1, o, void 0, C), await o.Promise);
            if (_?.Stop(), !t) return Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 预加载主要资源失败", [
                "CreatureDataId", u.CreatureDataComponent.GetCreatureDataId()
            ]), u.DoCallback(2), l?.Stop(), n.Stop(), 2;
            if (!e?.Valid) return u.DoCallback(4), l?.Stop(), n.Stop(), 4;
            var c = e.Entity.GetComponent(236),
                m = (c && (c.InitPreload(u), await c.InitMorph()), new Array);
            switch (d?.Start(), i.GetEntityConfigType()) {
                case Protocol_1.Aki.Protocol.rLs.F6n:
                    var g = ModelManager_1.ModelManager.GameModeModel.MapId,
                        P = i.GetPbDataId(),
                        g = r.PbDataPreloadDataMap.get(g)
                        ?.get(P);
                    if (g) this.ypr(g, u.MainAsset);
                    else {
                        P = i.GetTemplateId();
                        if (!P) break;
                        g = r.GetTemplatePreloadData(P);
                        g && this.ypr(g, u.MainAsset)
                    }
                    break;
                case Protocol_1.Aki.Protocol.rLs.lTs:
                    var P = i.GetPbEntityInitData()
                        ?.BlueprintType;
                    P && (g = ModelManager_1.ModelManager.CreatureModel.GetEntityTemplate(P)) && (P = r
                        .GetTemplatePreloadData(g.Id)) && this.ypr(P, u.MainAsset);
                    break;
                case Protocol_1.Aki.Protocol.rLs.Proto_Template:
                    g = i.GetPbDataId(), P = r.GetTemplatePreloadData(g);
                    P && this.ypr(P, u.MainAsset)
            }
            o = new GameModePromise_1.GameModePromise;
            if (ModelManager_1.ModelManager.PreloadModelNew?.EnablePreloadLog && Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Preload", 4, "[预加载] 开始预加载主体固定资源资源", ["CreatureDataId", u.CreatureDataComponent
                    .GetCreatureDataId()
                ], ["EntityConfigType", i.GetEntityConfigType()], ["\nAssets", "\n" + Array.from(u.MainAsset
                        .AssetPathSet)
                    .map(e => "" + e)
                    .join("\n")
                ]), this.LoadAssetAsync(u.MainAsset, u.LoadPriority, !1, o, e => {
                    e || Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 预加载固定资源失败", [
                        "CreatureDataId", u.CreatureDataComponent.GetCreatureDataId()
                    ])
                }, C), m.push(o.Promise), d?.Stop(), s?.Start(), u.FightAssetManager.SkillAssetManager.SkillAssetMap
                .size) {
                let o = u.FightAssetManager.SkillAssetManager.SkillAssetMap.size;
                for (const [E, L] of u.FightAssetManager.SkillAssetManager.SkillAssetMap) {
                    ModelManager_1.ModelManager.PreloadModelNew?.EnablePreloadLog && Log_1.Log.CheckDebug() && Log_1
                        .Log.Debug("Preload", 4, "[预加载] 开始预加载技能资源", ["CreatureDataId", u.CreatureDataComponent
                            .GetCreatureDataId()
                        ], ["SkillId", E], ["\nAssets", "\n" + Array.from(L.AssetPathSet)
                            .map(e => "" + e)
                            .join("\n")
                        ]);
                    var A = new GameModePromise_1.GameModePromise;
                    this.LoadAssetAsync(L, u.LoadPriority, !1, A, e => {
                        --o || s?.Stop(), e || Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                            "[预加载] 预加载技能失败", ["CreatureDataId", u.CreatureDataComponent
                                .GetCreatureDataId()
                            ], ["SkillId", E])
                    }, C), m.push(A.Promise)
                }
            } else s?.Stop();
            f?.Start();
            const v = u.FightAssetManager.BulletAssetManager;
            let M = v.BulletAssetMap.size;
            if (M)
                for (const [I, B] of v.BulletAssetMap) {
                    var D, h = new GameModePromise_1.GameModePromise;
                    ModelManager_1.ModelManager.PreloadModelNew?.EnablePreloadLog && (D = v.IndexMapping.get(I),
                        Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Preload", 4, "[预加载] 开始预加载子弹资源", [
                        "CreatureDataId", u.CreatureDataComponent.GetCreatureDataId()
                    ], ["bulletId", D], ["\nAssets", "\n" + Array.from(B.AssetPathSet)
                        .map(e => "" + e)
                        .join("\n")
                    ]), this.LoadAssetAsync(B, u.LoadPriority, !1, h, e => {
                        --M || f?.Stop(), e || (e = v.IndexMapping.get(I), Log_1.Log.CheckError() && Log_1
                            .Log.Error("Preload", 4, "[预加载] 预加载子弹失败", ["CreatureDataId", u
                                .CreatureDataComponent.GetCreatureDataId()
                            ], ["BulletId", e]))
                    }, C), m.push(h.Promise)
                } else f?.Stop();
            t = await Promise.all(m);
            if (!e.Valid) return u.DoCallback(4), l?.Stop(), n.Stop(), 4;
            if (i.GetRemoveState()) return u.DoCallback(4), l?.Stop(), n.Stop(), 4;
            let p = !0;
            for (const S of t) S || (p = !1);
            return p ? (a.SetResult(3), i.SetPreloadFinished(!0), EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.PreloadEntityFinished, e), u.DoCallback(3), l?.Stop(), n.Stop(), a.Promise) : (u
                .DoCallback(2), l?.Stop(), n.Stop(), 2)
        }
        static RemoveEntity(e) {
            var o, t = ModelManager_1.ModelManager.PreloadModelNew,
                r = t.GetEntityAssetElement(e);
            r && r.EntityHandle?.Valid && 4 !== r.LoadState && (r.LoadState = 4, (o = t.HoldPreloadObject
                    .RemoveEntityAssets(r.EntityHandle.CreatureDataId)) || Log_1.Log.CheckError() && Log_1.Log
                .Error("Preload", 4, "HoldPreloadObject:RemoveEntityAssets Error", ["result", o], ["Key", r
                    .EntityHandle.CreatureDataId
                ]), r.Clear(), t.RemoveEntityAsset(e))
        }
        static async PreloadPlot(e, o, t, r = 0) {
            e = StringUtils_1.StringUtils.Format("{0},{1},{2}", e, o.toString(), t.toString()), o = ModelManager_1
                .ModelManager.PreloadModelNew.PlotAssetManager;
            if (o.LoadStateMap.has(e)) {
                t = o.LoadStateMap.get(e);
                if (3 === t) return 3;
                if (1 === t) return 1
            }
            if (!o.CheckCanLoad(e, r)) return o.AddPending(e, r), 0;
            o.LoadStateMap.set(e, 1);
            t = await this.nI1(e);
            return o.LoadStateMap.set(e, t), t
        }
        static RemovePlot(e, o, t) {
            var r = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager,
                e = StringUtils_1.StringUtils.Format("{0},{1},{2}", e, o.toString(), t.toString());
            r.LoadStateMap.delete(e), r.RemovePending(e), this.sI1(e), this.aI1()
        }
        static async nI1(e) {
            var o = e.split(","),
                o = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(o[0], Number(o[1]), Number(o[2]));
            if (!o) return 2;
            var t = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.AddPlotAssetElement(e);
            if (!t) return 2;
            var r = new PreloadDefine_1.PlotAssetExtra(e),
                o = (this.hI1(o, t, r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 26,
                        "[预加载][Plot] 剧情预载资源 --- 开始", ["id", e], ["length", t.AssetPathSet.size]),
                    new GameModePromise_1.GameModePromise),
                a = BaseConfigController_1.BaseConfigController.GetIosAuditFirstDownloadTipWithSkip();
            this.LoadAssetAsync(t, 101, !1, o, void 0, a);
            let i = await o.Promise;
            return i && (this.zUg(e, t, r), o = new GameModePromise_1.GameModePromise, this.LoadAssetAsync(t, 101, !
                    1, o, void 0, a), i = await o.Promise), i = await ModelManager_1.ModelManager.PreloadModelNew
                .PlotAssetManager.LoadExtraAsset(r), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 26,
                    "[预加载][Plot] 剧情预载资源 --- 结束", ["id", e], ["result", i]), i ? 3 : 2
        }
        static hI1(e, o, t) {
            var r, a = ModelManager_1.ModelManager.PreloadModelNew;
            let i = void 0,
                n = -1;
            for (const d of e)
                if ("SetPlotMode" === d.Name) {
                    var l = d.Params;
                    i = l.Mode
                } else if ("BeginFlowTemplate" === d.Name) {
                l = d.Params;
                n = l.Actors.findIndex(e => e.IsPlayer)
            } else if ("ShowTalk" === d.Name) {
                var _, s, f = d.Params;
                if ("LevelA" !== i && "LevelB" !== i || (_ = f.SequenceDataAsset) && a.PlotAssetManager.AddPath(o,
                        _), "LevelC" === i || "LevelB" === i) {
                    const u = [];
                    f.TalkItems.forEach(e => {
                        e.TidTalk && e.PlayVoice && u.push(e.TidTalk)
                    });
                    for (const c of u) StringUtils_1.StringUtils.IsEmpty(c) || (s = PlotAudioById_1
                        .configPlotAudioById.GetConfig(c)) && s.GenLipSync && (s = PlotAudioModel_1
                        .PlotAudioModel.GetAudioMouthAnimName(s), a.PlotAssetManager.AddPath(o, s))
                }
                "LevelC" === i && this.hG0(f, n, o)
            } else "PlaySequenceData" === d.Name ? (_ = d.Params.Path) && a.PlotAssetManager.AddPath(o, _) :
                "PlayMovie" === d.Name && (f = d.Params, (r = ConfigManager_1.ConfigManager.VideoConfig
                    .GetVideoData(f.VideoName)) ? (a.PlotAssetManager.AddPath(o, r.CgFile), t.VideoPath = r
                    .CgFile) : Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 26, "[预加载][Plot] 视频数据不存在", [
                    "视频名称", f.VideoName
                ]))
        }
        static hG0(e, o, t) {
            var r = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager;
            for (const i of e.TalkItems)
                if (i.ActorMontageArray)
                    for (const n of i.ActorMontageArray) {
                        var a = this.lG0(n, o);
                        a && r.AddPath(t, a)
                    }
        }
        static lG0(e, o) {
            if (void 0 !== e.MontageId) {
                o = e.ActorIndex === o, e = e.IsAbpMontage ? ModelManager_1.ModelManager.PlotModel
                    .GetAbpMontageConfig(e.MontageId, o) : ModelManager_1.ModelManager.PlotModel.GetMontageConfig(e
                        .MontageId, o);
                if (e?.ActionMontage) return e.ActionMontage
            }
        }
        static zUg(e, o, t) {
            var r, a = ModelManager_1.ModelManager.PreloadModelNew;
            for (const i of a.PlotAssetManager.GetAllLoadedAssets(e)) i.IsA(UE.BP_SequenceData_C.StaticClass()) && (
                    r = i)
                .NeedSwitchMainCharacter && r.GeneratedData && (1 === ModelManager_1.ModelManager.PlayerInfoModel
                    ?.GetPlayerGender() ? (a.PlotAssetManager.AddPath(o, r.GeneratedData.MalePlayerBP
                        .ToAssetPathName()), a.PlotAssetManager.AddPath(o, r.GeneratedData.MaleMesh
                        .ToAssetPathName())) : 0 === ModelManager_1.ModelManager.PlayerInfoModel
                ?.GetPlayerGender() && (a.PlotAssetManager.AddPath(o, r.GeneratedData.FemalePlayerBP
                        .ToAssetPathName()), a.PlotAssetManager.AddPath(o, r.GeneratedData.FemaleMesh
                        .ToAssetPathName())))
        }
        static sI1(e) {
            var o = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager.RemovePlotAssetElement(e);
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Preload", 26, "[预加载][Plot] 移除剧情预载资源", ["id", e], ["result",
                o])
        }
        static async aI1() {
            var e, o = ModelManager_1.ModelManager.PreloadModelNew.PlotAssetManager,
                t = o.CheckAndGetPendingPreload();
            return t ? (o.LoadStateMap.set(t.Id, 1), e = await this.nI1(t.Id), o.LoadStateMap.set(t.Id, e), e) : 0
        }
        static async PreloadPlotUi(e, o, t) {
            await ModelManager_1.ModelManager.PreloadModelNew.PlotUiAssetManager.PreloadPlotUiAsset(e, o, t)
        }
        static LoadAssetAsync(o, e, t, r, a, i = !1) {
            o.AddPromise(r), this.Apr(o, e, e => {
                a?.(e), o.SetPromiseResult(e)
            }, t, i)
        }
        static async PreLoadLevelEntityByPbDataIds(e) {
            if (!ModelManager_1.ModelManager.CreatureModel) return !1;
            if (e.length <= 0) return !1;
            var o, t = new Array;
            for (o of e) {
                o = Number(o);
                var r = this.y71(o, () => {});
                t.push(r)
            }
            let a = !0;
            for (const i of await Promise.all(t)) 2 === i && (a = !1);
            e = ModelManager_1.ModelManager.PreloadModelNew.HoldPreloadObject;
            return ModelManager_1.ModelManager.CreatureModel.EnableEntityLog && Log_1.Log.CheckInfo() && Log_1.Log
                .Info("Preload", 80, "[预加载] 根据pbDataIds批量预加载实体:结束", ["预加载结果", a], ["HoldObjectsMapCount", e
                    ?.EntityAssetMap.Num()
                ]), a
        }
        static async y71(o, e) {
            var t = ModelManager_1.ModelManager.PreloadModelNew,
                r = new CustomPromise_1.CustomPromise,
                a = ModelManager_1.ModelManager.CreatureModel;
            if (!a) return 2;
            var a = a.GetCompleteEntityData(o),
                i = a?.ComponentsData;
            if (!i) return 2;
            var n = t.GetPbEntityAssetElement(o);
            if (n) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Preload", 80, "[预加载] pb实体重复预加载"), e?.(2), 2;
            (n = new PreloadDefine_1.PbEntityAssetElement(o))
            .LoadState = 0, n.Promise = r.Promise, n.AddCallback(e), t.AddPbEntityAsset(o, n);
            var i = (0, IComponent_1.getComponent)(i, "ModelComponent"),
                l = i?.ModelType;
            return i && !0 === i.Disabled && "ModelId" === l?.Type && this.CollectAssetByModelId(n, l.ModelId ??
                0) && this.Svl(n.MainAsset, i) ? (e?.(2), 2) : (l = BaseConfigController_1.BaseConfigController
                    .GetIosAuditFirstDownloadTipWithSkip(), i = new GameModePromise_1.GameModePromise, this
                    .LoadAssetAsync(n.MainAsset, n.LoadPriority, !1, i, void 0, l), await i.Promise ? (e = n
                        .MainAsset, i = ModelManager_1.ModelManager.GameModeModel.MapId, (i = t.PbDataPreloadDataMap
                            .get(i)
                            ?.get(o)) ? this.ypr(i, e) : (i = a.BlueprintType) && (a = ModelManager_1.ModelManager
                            .CreatureModel.GetEntityTemplate(i)) && (i = t.GetTemplatePreloadData(a.Id)) && this
                        .ypr(i, e), t = new GameModePromise_1.GameModePromise, this.LoadAssetAsync(e, n
                            .LoadPriority, !1, t, e => {
                                e || Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 80, "[预加载] 预加载固定资源失败", [
                                    "pbDataId", o
                                ])
                            }, l), await t.Promise ? (r.SetResult(3), n.DoCallback(3), r.Promise) : (n.DoCallback(
                            2), 2)) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 80, "[预加载] 预加载主要资源失败", [
                        "pbDataId", o
                    ]), n.DoCallback(2), 2))
        }
        static ClearAllPbLevelEntityPb() {
            ModelManager_1.ModelManager.PreloadModelNew.ClearPbEntityAsset()
        }
        static FlushSkill(e, o) {
            var t, e = e.FightAssetManager.SkillAssetManager.GetSkill(o);
            return e ? ([e, t] = this.Ppr(e), e && t ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Preload", 3,
                "[预加载] 技能资源预加载中，立马使用技能会变成同步加载", ["SkillId", o]), !1) : e) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Preload", 4, "[预加载] FlushSkill失败，技能不存在", ["SkillId", o]), !1)
        }
        static FlushBullet(e, o) {
            var t, e = e.FightAssetManager.BulletAssetManager.GetBullet(o);
            return e ? ([e, t] = this.Ppr(e), e && t && Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 3,
                "[预加载] 子弹资源预加载中，立马使用子弹会变成同步加载", ["bulletId", o]), e) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("Preload", 4, "[预加载] FlushBullet失败，子弹不存在", ["BulletId", o]), !1)
        }
        static Ppr(e) {
            if (!e.Loading()) return [!0, !1];
            let o = !0;
            for (const s of e.NeedLoadAssets) {
                e.AddLoading(s);
                var t, r, a = ResourceSystem_1.ResourceSystem.Load(s, UE.Object);
                e.RemoveLoading(s), a?.IsValid() ? (e.AddObject(s, a), a.IsA(UE.AnimMontage.StaticClass()) && (t = e
                    .GetEntityAssetElement()) && (t = t.Entity?.GetComponent(27)) && (r = UE
                    .BlueprintPathsLibrary.GetBaseFilename(s), t.AddMontage(r, a, s))) : (o = !1, Log_1.Log
                    .CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 同步加载资源失败", ["Path", s]))
            }
            var i = 0 < e.LoadingSet.size;
            for (const f of e.LoadingSet) {
                var n, l, _ = ResourceSystem_1.ResourceSystem.Load(f, UE.Object);
                e.RemoveLoading(f), _?.IsValid() ? (e.AddObject(f, _), _.IsA(UE.AnimMontage.StaticClass()) && (n = e
                    .GetEntityAssetElement()) && (n = n.Entity?.GetComponent(27)) && (l = UE
                    .BlueprintPathsLibrary.GetBaseFilename(f), n.AddMontage(l, _, f))) : (o = !1, Log_1.Log
                    .CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] 同步加载资源失败", ["Path", f]))
            }
            return [o, i]
        }
        static Apr(n, l, _, s, f = !1) {
            if (n.NeedLoadAssets.length) {
                let r = void 0;
                var e = n.GetEntityAssetElement();
                e && (r = e.Entity?.GetComponent(26));
                let a = n.NeedLoadAssets.length,
                    i = 0;
                for (let e = 0; e < n.NeedLoadAssets.length; e++) {
                    var o = n.NeedLoadAssets[e];
                    const d = n.NeedLoadAssetTypes[e];
                    n.AddLoading(o), this.xpr(o, l, (e, o, t) => {
                        if (a--, n.RemoveLoading(o), e) {
                            if (1 === d && t.IsA(UE.AnimMontage.StaticClass()) && r && (e = UE
                                    .BlueprintPathsLibrary.GetBaseFilename(o), r.AddMontage(e, t, o)), n
                                .AddObject(o, t), s) switch (d) {
                                case 2:
                                    this.upr(n, t);
                                    break;
                                case 0:
                                    this.epr(n, t);
                                    break;
                                case 1:
                                    t.IsA(UE.AnimMontage.StaticClass()) ? this.hpr(n, t, animBuffList) :
                                        t.IsA(UE.AnimSequenceBase.StaticClass()) && this.lpr(n, t,
                                            animBuffList);
                                    break;
                                case 6:
                                    this.cpr(n, t)
                            }
                        } else i++;
                        a || (s && n.NeedLoadCount() ? this.Apr(n, l, _, s, f) : _?.(0 === i))
                    }, f)
                }
                n.NeedLoadAssets.length = 0, n.NeedLoadAssetTypes.length = 0
            } else _?.(!0)
        }
        static epr(e, o) {
            var t, r;
            o && ((t = StatSeconds_1.StatSecondsAccumulator.Create("CollectAssetByActorClass"))
                .Start(), r = (0, puerts_1.$ref)(void 0), UE.KuroStaticLibrary.GetCharacterAnimClass(o, r), o =
                (0, puerts_1.$unref)(r)) && (this.cpr(e, o), t.Stop())
        }
        static cpr(o, e) {
            if (e) {
                (0, puerts_1.$unref)(animationAssetSetRef)
                .Empty(), UE.KuroStaticLibrary.GetAnimAssetsByAnimBlueprintClass(e, animationAssetSetRef);
                var t = (0, puerts_1.$unref)(animationAssetSetRef);
                if (0 !== t.Num()) {
                    for (let e = 0; e < t.Num(); ++e) {
                        var r = t.Get(e);
                        r.IsA(UE.AnimSequence.StaticClass()) ? this.lpr(o, r, animBuffList) : r.IsA(UE.AnimMontage
                            .StaticClass()) && this.hpr(o, r, animBuffList)
                    }
                    this._pr(o, animBuffList)
                }
            }
        }
        static lpr(o, e, t) {
            var r = StatSeconds_1.StatSecondsAccumulator.Create("CollectAssetByAnimSequence"),
                a = (r.Start(), (0, puerts_1.$unref)(animNotifyEventsRef)
                    .Empty(), UE.KuroStaticLibrary.GetAnimSequenceNotifies(e, animNotifyEventsRef), (0, puerts_1
                        .$unref)(animNotifyEventsRef)),
                i = a.Num();
            if (0 !== i) {
                for (let e = 0; e < i; ++e) {
                    var n = a.Get(e);
                    this.Mpr(o, n, t)
                }
                r.Stop()
            }
        }
        static hpr(o, e, t) {
            var r = StatSeconds_1.StatSecondsAccumulator.Create("CollectAssetByAnimMontage");
            r.Start();
            (0, puerts_1.$unref)(animNotifyEventsRef)
            .Empty(), UE.KuroStaticLibrary.GetAnimMontageNotifies(e, animNotifyEventsRef);
            var a = (0, puerts_1.$unref)(animNotifyEventsRef);
            if (0 < a.Num())
                for (let e = 0; e < a.Num(); ++e) {
                    var i = a.Get(e);
                    this.Mpr(o, i, t)
                }(0, puerts_1.$unref)(animSequenceBasesRef)
                .Empty(), UE.KuroStaticLibrary.GetAnimSequencesByAnimMontage(e, animSequenceBasesRef);
            var n = (0, puerts_1.$unref)(animSequenceBasesRef);
            if (0 < n.Num())
                for (let e = 0; e < n.Num(); ++e) {
                    var l = n.Get(e);
                    this.lpr(o, l, t)
                }
            r.Stop()
        }
        static Mpr(e, o, t) {
            if (o.NotifyStateClass?.IsValid()) {
                if (o.NotifyStateClass.IsA(UE.AnimNotifyStateEffect_C.StaticClass())) return (r = o.NotifyStateClass
                        .EffectDataAssetRef?.ToAssetPathName()) && 0 !== r.length && "None" !== r ? void e
                    .AddEffect(r) : void 0;
                if (o.NotifyStateClass.IsA(UE.TsAnimNotifyStateAddBuff_C.StaticClass())) return (r = o
                        .NotifyStateClass)
                    .BuffId ? void t.push(r.BuffId) : void 0
            }
            var r;
            if (o.Notify?.IsValid()) return o.Notify.IsA(UE.AnimNotifyEffect_C.StaticClass()) ? (r = o.Notify
                    .EffectDataAssetRef?.ToAssetPathName()) && 0 !== r.length && "None" !== r ? void e
                .AddEffect(r) : void 0 : void(o.Notify.IsA(UE.TsAnimNotifyAddBuff_C.StaticClass()) && (e = o
                        .Notify)
                    .BuffId && t.push(e.BuffId))
        }
        static _pr(e, o) {
            if (o?.length) {
                var t = StatSeconds_1.StatSecondsAccumulator.Create("CollectAssetByBuffIdList"),
                    o = (t.Start(), ConfigManager_1.ConfigManager.BuffItemConfig.GetBuffConfigs(0, o));
                if (o)
                    for (const r of o) this.fpr(e, r);
                t.Stop()
            }
        }
        static fpr(e, o) {
            if (o) {
                var t = StatSeconds_1.StatSecondsAccumulator.Create("CollectAssetByBuffInfo");
                if (t.Start(), o.GameplayCueIds)
                    for (const a of o.GameplayCueIds) {
                        var r = GameplayCueById_1.configGameplayCueById.GetConfig(a);
                        if (r) {
                            r.Path.length && e.AddEffect(r.Path);
                            for (const i of r.Resources) i.length && e.AddEffect(i)
                        }
                    }
                t.Stop()
            }
        }
        static xpr(t, e, r, o = !1) {
            t?.length ? o ? (o = ResourceSystem_1.ResourceSystem.GetLoadedAsset(t, UE.Object))
                ?.IsValid() ? r?.(!0, t, o) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                        "[IosAudit][预加载] 预加载资源失败", ["Path", t]), r?.(!1, t, void 0), Info_1.Info.IsBuildShipping ||
                    ((o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(386))
                        .SetTitle("[IosAudit]预加载资源失败"), o.TextArgs = ["" + t], ControllerHolder_1.ControllerHolder
                        .ConfirmBoxController.ShowNetWorkConfirmBoxView(o))) : ResourceSystem_1.ResourceSystem
                .LoadAsync(t, UE.Object, (e, o) => {
                    e?.IsValid() ? r?.(!0, t, e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                            "[预加载] 预加载资源失败", ["Path", o]), r?.(!1, t, void 0), Info_1.Info
                        .IsBuildShipping || ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(386))
                            .SetTitle("预加载资源失败"), e.TextArgs = ["" + o], ControllerHolder_1.ControllerHolder
                            .ConfirmBoxController.ShowNetWorkConfirmBoxView(e)))
                }, e) : (Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4, "[预加载] path路径为空"), r?.(!1, t,
                    void 0))
        }
        static CollectAssetByModelId(e, o, t) {
            var r = ModelManager_1.ModelManager.PreloadModelNew;
            if (PublicUtil_1.PublicUtil.UseDbConfig()) {
                var a = r.GetModelConfigPreloadData(o);
                if (!a) return !1;
                e.BlueprintClassPath = a.ActorClassPath;
                const i = t ?? e.MainAsset;
                this.ypr(a, i)
            } else {
                a = "" + r.ModelConfigJsonExportPath + o + ".json";
                if (UE.BlueprintPathsLibrary.FileExists(a)) {
                    r = (0, puerts_1.$ref)("");
                    if (UE.KuroStaticLibrary.LoadFileToString(r, a), !(o = (0, puerts_1.$unref)(r))
                        ?.length) return !1;
                    r = JSON.parse(o);
                    e.BlueprintClassPath = r.ActorClassPath;
                    const i = t ?? e.MainAsset;
                    this.ypr(r.AssetRecord, i)
                } else Log_1.Log.CheckError() && Log_1.Log.Error("World", 4, "[预加载] 不存在配置文件，重新导出ModelConfig对应的配置？",
                    ["Path", a])
            }
            return !0
        }
        static Svl(e, o) {
            if (!o) return !1;
            var t = o.ModelType;
            switch (t.Type) {
                case "LevelPrefab":
                    var r = IComponent_1.levelPrefabBpPathConfig[t.BlueprintPath];
                    r?.length && e.AddOther(r), t.PrefabPath?.length && e.AddOther(t.PrefabPath);
                    break;
                case "Npc":
                    if (t.BlueprintPath.length && e.AddActorClass(t.BlueprintPath), t.Abp?.length && e
                        .AddAnimationBlueprint(t.Abp), t.NpcModel) switch (t.NpcModel.Type) {
                        case "Da":
                            e.AddAsset(7, t.NpcModel.Da);
                            break;
                        case "Mesh":
                            e.AddAsset(4, t.NpcModel.Mesh)
                    }
                    break;
                case "Animal":
                    t.BlueprintPath.length && e.AddActorClass(t.BlueprintPath), t.Abp?.length && e
                        .AddAnimationBlueprint(t.Abp), t.AnimalModel && "Mesh" === t.AnimalModel.Type && e.AddAsset(
                            4, t.AnimalModel.Mesh)
            }
            return !0
        }
        static CollectAssetBySkillId(e, o, t) {
            PreloadControllerNew.Hj1.Start();
            var r = ModelManager_1.ModelManager.PreloadModelNew,
                a = r.GetCommonSkill(o);
            let i = !1,
                n = !1,
                l = void 0;
            if (a) {
                i = !0, n = a[0];
                var _ = a[1];
                l = new PreloadDefine_1.AssetElement(e), e.FightAssetManager.SkillAssetManager.AddSkill(o, l);
                for (let e = 0; e < _.NeedLoadAssets.length; e++) {
                    var s = _.NeedLoadAssets[e],
                        f = _.NeedLoadAssetTypes[e];
                    l.AddAsset(f, s)
                }
            }
            if (e.BlueprintClassPath?.length)
                if (PublicUtil_1.PublicUtil.UseDbConfig()) {
                    a = e.FightAssetManager.SkillAssetManager.GetEntitySkillPreload(o);
                    if (a) {
                        l = l || new PreloadDefine_1.AssetElement(e), e.FightAssetManager.SkillAssetManager
                            .AddSkill(o, l);
                        for (const m of a) this.ypr(m, l)
                    }
                } else {
                    var d = e.BlueprintClassPath.substring(CHARACTER_PREFIX_PATH.length);
                    const g = [d];
                    e.HasMorphAssets && e.MorphAssetsPaths && e.MorphAssetsPaths.forEach(e => {
                        g.push(e.substring(CHARACTER_PREFIX_PATH.length))
                    });
                    for (const P of g) {
                        var u = P.substring(0, P.lastIndexOf(".")),
                            u = "" + r.SkillJsonExportPath + u + "/",
                            c = PublicUtil_1.PublicUtil.GetFiles(u, String(o));
                        if (c.length) {
                            l || (l = new PreloadDefine_1.AssetElement(e), e.FightAssetManager.SkillAssetManager
                                .AddSkill(o, l));
                            for (const A of c) {
                                var C = (0, puerts_1.$ref)("");
                                UE.KuroStaticLibrary.LoadFileToString(C, A), (C = (0, puerts_1.$unref)(C))
                                    ?.length && (C = JSON.parse(C), this.ypr(C.AssetRecord, l))
                            }
                        } else if (t && Log_1.Log.CheckError() && Log_1.Log.Error("World", 4, "[预加载] 不存在技能配置文件", [
                                "Path", u
                            ], ["SkillId", o], ["是否公共技能", i], ["是否拥有蒙太奇", n], ["CreatureDataId", e
                                .CreatureDataComponent?.GetCreatureDataId()
                            ]), P === d) return PreloadControllerNew.Hj1.Stop(), l
                    }
                }
            else Log_1.Log.CheckError() && Log_1.Log.Error("World", 4, "[预加载] 角色蓝图无效", ["SkillId", o], [
                "CreatureDataId", e.CreatureDataComponent?.GetCreatureDataId()
            ]);
            return PreloadControllerNew.Hj1.Stop(), l
        }
        static ModelAssetElementCollectAssetBySkillId(e, o, t) {
            PreloadControllerNew.Hj1.Start();
            var r, a = ModelManager_1.ModelManager.PreloadModelNew,
                i = a.GetCommonSkill(e);
            let n = !1,
                l = !1,
                _ = void 0;
            if (i) {
                n = !0, l = i[0];
                var s = i[1];
                _ = new PreloadDefine_1.AssetElement(void 0), o.SkillAssetManager.AddSkill(e, _);
                for (let e = 0; e < s.NeedLoadAssets.length; e++) {
                    var f = s.NeedLoadAssets[e],
                        d = s.NeedLoadAssetTypes[e];
                    _.AddAsset(d, f)
                }
            }
            return o.BlueprintClassPath?.length ? (PublicUtil_1.PublicUtil.UseDbConfig() ? (i = o.SkillAssetManager
                .GetEntitySkillPreload(e)) && (_ = _ || new PreloadDefine_1.AssetElement(void 0), o
                .SkillAssetManager.AddSkill(e, _), this.ypr(i, _)) : (i = (i = o.BlueprintClassPath
                    .substring(CHARACTER_PREFIX_PATH.length))
                .substring(0, i.lastIndexOf(".")), a = "" + a.SkillJsonExportPath + i + `/${e}.json`, UE
                .BlueprintPathsLibrary.FileExists(a) ? (r = (i = "", puerts_1.$ref)(""), UE
                    .KuroStaticLibrary.LoadFileToString(r, a), (i = (0, puerts_1.$unref)(r))
                    ?.length && (_ || (_ = new PreloadDefine_1.AssetElement(void 0), o.SkillAssetManager
                        .AddSkill(e, _)), r = JSON.parse(i), this.ypr(r.AssetRecord, _))) : t && Log_1.Log
                .CheckError() && Log_1.Log.Error("World", 4, "[预加载] 不存在技能配置文件", ["Path", a], ["是否公共技能", n],
                    ["是否拥有蒙太奇", l])), PreloadControllerNew.Hj1.Stop()) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("World", 4, "[预加载] 角色蓝图无效", ["SkillId", e]), PreloadControllerNew.Hj1.Stop()), _
        }
        static async CollectModelAssetSkillMap(i) {
            var e = i.BlueprintClassPath;
            if (e?.length) {
                e = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(e);
                if (e) {
                    e = e.SkillDataTable.ToAssetPathName();
                    const n = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.DataTable, (e, o) => {
                        if (e) {
                            var t = new Array;
                            DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, t);
                            for (const a of t) {
                                var r = Number(a);
                                this.ModelAssetElementCollectAssetBySkillId(r, i, !1)
                            }
                        }
                        n.SetResult()
                    }), await n.Promise
                }
            }
        }
        static async CollectModelAssetBulletMap(i) {
            var e = i.BlueprintClassPath;
            if (e?.length) {
                e = ConfigManager_1.ConfigManager.WorldConfig.GetCharacterFightInfo(e);
                if (e) {
                    e = e.BulletDataTable.ToAssetPathName();
                    const n = new CustomPromise_1.CustomPromise;
                    ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.DataTable, (e, o) => {
                        if (e) {
                            var t = new Array;
                            DataTableUtil_1.DataTableUtil.GetDataTableAllRowNamesFromTable(e, t);
                            for (const a of t) {
                                var r = BigInt(a);
                                this.ModelAssetElementCollectAssetByBulletId(i, r)
                            }
                        }
                        n.SetResult()
                    }), await n.Promise
                }
            }
        }
        static CollectAssetByBulletId(e, o) {
            var t = ModelManager_1.ModelManager.PreloadModelNew;
            if (!PublicUtil_1.PublicUtil.UseDbConfig()) {
                var r = e.BlueprintClassPath.substring(CHARACTER_PREFIX_PATH.length),
                    r = r.substring(0, r.lastIndexOf(".")),
                    r = "" + t.BulletJsonExportPath + r + `/${o}.json`;
                if (!UE.BlueprintPathsLibrary.FileExists(r)) return void(Log_1.Log.CheckError() && Log_1.Log.Error(
                    "World", 4, "[预加载] 不存在子弹配置文件", ["Path", r]));
                var a = (0, puerts_1.$ref)("");
                if (UE.KuroStaticLibrary.LoadFileToString(a, r), !(r = (0, puerts_1.$unref)(a))
                    ?.length) return;
                const i = new PreloadDefine_1.AssetElement(e);
                e.FightAssetManager.BulletAssetManager.AddBullet(o, i);
                a = JSON.parse(r);
                return this.ypr(a.AssetRecord, i), i
            }
            PreloadControllerNew.a31.Start();
            r = t.GetBulletPreloadData(e.BlueprintClassPath, o);
            if (r) {
                const i = new PreloadDefine_1.AssetElement(e);
                return e.FightAssetManager.BulletAssetManager.AddBullet(o, i), PreloadControllerNew.a31.Stop(),
                    PreloadControllerNew.h31.Start(), this.ypr(r, i), PreloadControllerNew.h31.Stop(), i
            }
            PreloadControllerNew.a31.Stop()
        }
        static ModelAssetElementCollectAssetByBulletId(e, o) {
            var t = ModelManager_1.ModelManager.PreloadModelNew;
            if (!PublicUtil_1.PublicUtil.UseDbConfig()) {
                var r = e.BlueprintClassPath.substring(CHARACTER_PREFIX_PATH.length),
                    r = r.substring(0, r.lastIndexOf(".")),
                    r = "" + t.BulletJsonExportPath + r + `/${o}.json`;
                if (!UE.BlueprintPathsLibrary.FileExists(r)) return void(Log_1.Log.CheckError() && Log_1.Log.Error(
                    "World", 4, "[预加载] 不存在子弹配置文件", ["Path", r]));
                var a = (0, puerts_1.$ref)("");
                if (UE.KuroStaticLibrary.LoadFileToString(a, r), !(r = (0, puerts_1.$unref)(a))
                    ?.length) return;
                const i = new PreloadDefine_1.AssetElement(void 0);
                e.BulletAssetManager.AddAsset(o, i);
                a = JSON.parse(r);
                return this.ypr(a.AssetRecord, i), i
            }
            PreloadControllerNew.a31.Start();
            r = t.GetBulletPreloadData(e.BlueprintClassPath, o);
            if (r) {
                const i = new PreloadDefine_1.AssetElement(void 0);
                return e.BulletAssetManager.AddAsset(o, i), PreloadControllerNew.a31.Stop(), PreloadControllerNew
                    .h31.Start(), this.ypr(r, i), PreloadControllerNew.h31.Stop(), i
            }
            PreloadControllerNew.a31.Stop()
        }
        static Dpr(e, o) {
            var t, r = ModelManager_1.ModelManager.PreloadModelNew;
            return PublicUtil_1.PublicUtil.UseDbConfig() ? !!(t = r.GetStateMachinePreloadData(o)) && (this.ypr(t,
                e), !0) : (t = "" + r.StateMachineJsonExportPath + o + ".json", UE.BlueprintPathsLibrary
                .FileExists(t) ? (o = (r = "", puerts_1.$ref)(""), UE.KuroStaticLibrary.LoadFileToString(o, t),
                    !!(r = (0, puerts_1.$unref)(o))
                    ?.length && (o = JSON.parse(r), this.ypr(o.AssetRecord, e), !0)) : (Log_1.Log
                .CheckError() && Log_1.Log.Error("World", 4, "[预加载] 不存在状态机文件", ["Path", t]), !1))
        }
        static CollectAssetByStateMachineNode(e, o) {
            var t = ModelManager_1.ModelManager.PreloadModelNew;
            if (!PublicUtil_1.PublicUtil.UseDbConfig()) {
                var r = "" + t.StateMachineJsonExportPath + o + ".json";
                if (!UE.BlueprintPathsLibrary.FileExists(r)) return void(Log_1.Log.CheckError() && Log_1.Log.Error(
                    "World", 4, "[预加载] 不存在状态机文件", ["Path", r]));
                var a = (0, puerts_1.$ref)("");
                if (UE.KuroStaticLibrary.LoadFileToString(a, r), !(r = (0, puerts_1.$unref)(a))
                    ?.length) return;
                const i = new PreloadDefine_1.AssetElement(e);
                a = JSON.parse(r);
                return this.ypr(a.AssetRecord, i), i
            }
            r = t.GetStateMachinePreloadData(o);
            if (r) {
                const i = new PreloadDefine_1.AssetElement(e);
                return this.ypr(r, i), i
            }
        }
        static RemoveSkill(e, o) {
            return e ? e.FightAssetManager.SkillAssetManager.RemoveSkill(o) : (Log_1.Log.CheckError() && Log_1.Log
                .Error("World", 4, "[预加载] entityAssetElement参数无效"), !1)
        }
        static RemoveBullet(e, o) {
            e ? e.FightAssetManager.BulletAssetManager.RemoveBullet(o) : Log_1.Log.CheckError() && Log_1.Log.Error(
                "World", 4, "[预加载] entityAssetElement参数无效")
        }
        static upr(o, t) {
            if (t?.IsValid()) {
                var e = StatSeconds_1.StatSecondsAccumulator.Create("CollectAssetByEffectModelBase");
                if (e.Start(), t.IsA(UE.EffectModelGroup_C.StaticClass())) {
                    var r = t,
                        a = r.EffectData.Num();
                    for (let e = 0; e < a; ++e) {
                        var i, n = r.EffectData.GetKey(e);
                        n?.IsValid() && (n.IsA(UE.EffectModelGroup_C.StaticClass()) ? Log_1.Log.CheckError() &&
                            Log_1.Log.Error("Preload", 4, "[预加载]子特效不能是DA_Fx_Group", ["父特效", t.GetName()], [
                                "子特效", n.GetName()
                            ]) : (this.upr(o, n), n.IsA(UE.EffectModelSkeletalMesh_C.StaticClass()) && ((i = n
                                    .AnimationRef)
                                ?.IsValid() ? i.IsA(UE.AnimSequence.StaticClass()) ? this.lpr(o, i,
                                    animBuffList) : i.IsA(UE.AnimMontage.StaticClass()) && this.hpr(o, i,
                                    animBuffList) : Log_1.Log.CheckError() && Log_1.Log.Error("Preload", 4,
                                    "[预加载]特效的mesh没有配置动画", ["父特效", t.GetName()], ["子特效", n.GetName()]))))
                    }
                }
                e.Stop()
            }
        }
        static ypr(e, o) {
            if (PreloadControllerNew.$j1.Start(), e.ActorClass)
                for (const r of e.ActorClass) o.AddActorClass(r);
            if (e.Animations)
                for (const a of e.Animations) o.AddAnimation(a);
            if (e.Effects)
                for (const i of e.Effects) {
                    o.AddEffect(i);
                    var t = o.GetEntityAssetElement()
                        ?.Entity?.Id;
                    t && ModelManager_1.ModelManager.PreloadModelNew.PreCreateEffect.AddPreCreateEffect(t, i)
                }
            if (e.Audios)
                for (const n of e.Audios) o.AddAudio(n);
            if (e.Materials)
                for (const l of e.Materials) o.AddMaterial(l);
            if (e.Meshes)
                for (const _ of e.Meshes) o.AddMesh(_);
            if (e.AnimationBlueprints)
                for (const s of e.AnimationBlueprints) o.AddAnimationBlueprint(s);
            if (e.Others)
                for (const f of e.Others) o.AddOther(f);
            PreloadControllerNew.$j1.Stop()
        }
        static OnLeaveLevel() {
            var e, o = ModelManager_1.ModelManager.PreloadModelNew;
            o.CommonAssetElement.Clear();
            for ([, e] of o.AllEntityAssetMap) 4 !== e.LoadState && e.Clear();
            return o.ClearEntityAsset(), o.ClearPbEntityAsset(), o.ClearPreloadResource(), o.CleanPlotAsset(), !0
        }
    }(exports.PreloadControllerNew = PreloadControllerNew)
    .Hj1 = Stats_1.Stat.Create("PreloadController.CollectAssetBySkillId"), PreloadControllerNew.a31 = Stats_1.Stat
    .Create("PreloadController.AddBulletAsset"), PreloadControllerNew.h31 = Stats_1.Stat.Create(
        "PreloadController.CopyBulletAssets"), PreloadControllerNew.$j1 = Stats_1.Stat.Create(
        "PreloadController.CopyAssets");
//# sourceMappingURL=PreloadControllerNew.js.map
