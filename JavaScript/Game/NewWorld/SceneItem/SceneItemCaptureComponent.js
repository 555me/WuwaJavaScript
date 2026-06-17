"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var s, r = arguments.length,
        n = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(s = t[a]) && (n = (r < 3 ? s(n) : 3 < r ? s(e, i, n) : s(e, i)) ||
            n);
    return 3 < r && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.SceneItemCaptureComponent = exports.SceneItemCaptureUtility = exports.ABSORB_PAWN_NAME_KEY = exports
    .VISION_CAPTURE_WITH_RANGE = exports.SPECIAL_CAPTURE_CHECK_TAG = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    DataTableUtil_1 = require("../../../Core/Utils/DataTableUtil"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Quat_1 = require("../../../Core/Utils/Math/Quat"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    SkeletalMeshEffectContext_1 = require("../../Effect/EffectContext/SkeletalMeshEffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    CodeDefineLevelConditionInfo_1 = require("../../LevelGamePlay/LevelConditions/CodeDefineLevelConditionInfo"),
    LevelGameplayActionsDefine_1 = require("../../LevelGamePlay/LevelGameplayActionsDefine"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    RenderModuleController_1 = require("../../Render/Manager/RenderModuleController"),
    GravityUtils_1 = require("../../Utils/GravityUtils"),
    BlackboardController_1 = require("../../World/Controller/BlackboardController"),
    SpecialDropEntityConfigId = (exports.SPECIAL_CAPTURE_CHECK_TAG = 1278397537, exports.VISION_CAPTURE_WITH_RANGE = !0,
        31e7),
    TempRotator = new Rotator_1.Rotator(0, -90, 0),
    CHECK_WATER_OFFSET_Z = 1e4,
    CHECK_GROUND_OFFSET_Z = 1e4,
    CHECK_WATER_PROFILE_KEY = "SceneItemCaptureComponent_CheckWaterHit",
    CHECK_GROUND_PROFILE_KEY = "SceneItemCaptureComponent_CheckGroundHit",
    MAX_LOD = 99,
    AbsorbedStateEffectPath =
    "/Game/Aki/Effect/MaterialController/Absorbed/DA_Fx_Group_Huanxiangshoufu.DA_Fx_Group_Huanxiangshoufu",
    AbsorbedStartEffectPath =
    "/Game/Aki/Effect/EffectGroup/Common/Fight/DA_Fx_Group_Shoufu_Start.DA_Fx_Group_Shoufu_Start";
exports.ABSORB_PAWN_NAME_KEY = "Absorb";
class SceneItemCaptureUtility {
    static AU() {
        this.IC || (this.IC = !0, this.Jaf = CommonParamById_1.configCommonParamById.GetIntConfig(
                "VisionCaptureCommonInteractoinRadius") ?? this.Jaf, this.Zaf = CommonParamById_1
            .configCommonParamById.GetIntConfig("VisionCaptureCommonActionId") ?? this.Zaf, this.qgg =
            CommonParamById_1.configCommonParamById.GetIntConfig("VisionCaptureCommonActionIdForMotor") ?? this
            .qgg, this.ehf = CommonParamById_1.configCommonParamById.GetIntConfig(
                "VisionCaptureCommonAbsorbRadius") ?? this.ehf, this.thf = CommonParamById_1
            .configCommonParamById.GetIntConfig("VisionCaptureSpecialActionId") ?? this.thf, this.Ogg =
            CommonParamById_1.configCommonParamById.GetIntConfig("VisionCaptureSpecialActionIdForMotor") ?? this
            .Ogg, this.ihf = CommonParamById_1.configCommonParamById.GetIntConfig(
                "VisionCaptureSpecialAbsorbRadius") ?? this.ihf, this.rhf = CommonParamById_1
            .configCommonParamById.GetIntConfig("VisionCaptureHuluDistanceMin") ?? this.rhf, this.ohf =
            CommonParamById_1.configCommonParamById.GetIntConfig("VisionCaptureHuluDistanceMax") ?? this.ohf,
            this.nhf = CommonParamById_1.configCommonParamById.GetIntConfig("VisionCaptureHuluAltitude") ?? this
            .nhf, this.GCf = CommonParamById_1.configCommonParamById.GetIntConfig(
                "VisionCaptureHuluOffsetOnHit") ?? this.GCf)
    }
    static get HuluDistanceMin() {
        return this.AU(), this.rhf
    }
    static get HuluDistanceMax() {
        return this.AU(), this.ohf
    }
    static get HuluAltitude() {
        return this.AU(), this.nhf
    }
    static get HuluOffsetOnHit() {
        return this.AU(), this.GCf
    }
    static PlayerHasTagId(t) {
        var e;
        return !!Global_1.Global.BaseCharacter.IsValid() && !!(e = Global_1.Global.BaseCharacter
            .CharacterActorComponent.Entity.GetComponent(221)) && e.HasTag(t)
    }
    static IsUsageSpecialCapture() {
        return !!exports.VISION_CAPTURE_WITH_RANGE && this.PlayerHasTagId(exports.SPECIAL_CAPTURE_CHECK_TAG)
    }
    static GetCaptureInteractionRadius() {
        return this.AU(), this.Jaf
    }
    static GetAbsorbRadius() {
        return this.AU(), this.IsUsageSpecialCapture() ? this.ihf : this.ehf
    }
    static GetAbsorbRadiusByBool(t) {
        return this.AU(), t ? this.ihf : this.ehf
    }
    static IsMotorDriving() {
        return !!Global_1.Global.BaseCharacter && (Global_1.Global.BaseCharacter.GetEntityNoBlueprint()
            ?.GetComponent(221)
            ?.HasAllTag(this.Ggg) ?? !1)
    }
    static GetActionId() {
        return this.AU(), this.IsMotorDriving() ? this.IsUsageSpecialCapture() ? this.Ogg : this.qgg : this
            .IsUsageSpecialCapture() ? this.thf : this.Zaf
    }
}(exports.SceneItemCaptureUtility = SceneItemCaptureUtility)
.Jaf = 200, SceneItemCaptureUtility.Zaf = 220004, SceneItemCaptureUtility.qgg = 220006, SceneItemCaptureUtility.ehf =
    800, SceneItemCaptureUtility.thf = 220005, SceneItemCaptureUtility.Ogg = 220007, SceneItemCaptureUtility.ihf = 5e3,
    SceneItemCaptureUtility.rhf = 350, SceneItemCaptureUtility.ohf = 750, SceneItemCaptureUtility.nhf = 300,
    SceneItemCaptureUtility.GCf = 50, SceneItemCaptureUtility.IC = !1, SceneItemCaptureUtility.Ggg = [1325052483,
        346080557
    ];
let SceneItemCaptureComponent = class SceneItemCaptureComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.ydn = 3e3, this.Idn = 500, this.rvi = 0, this.Lz = Vector_1.Vector.Create(),
            this.az = Quat_1.Quat.Create(), this.Gue = Rotator_1.Rotator.Create(), this.l9e = void 0, this._9e =
            0, this.Tdn = "", this.Ldn = 0, this.vzi = void 0, this.Mao = void 0, this.vao = void 0, this.Ddn =
            Vector_1.Vector.Create(), this.Rdn = Vector_1.Vector.Create(), this.i4o = void 0, this.Ora = !1,
            this.Ad_ = !1, this.MeshHalfHeight = 0, this.OBu = () => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 20, "停止声骸掉落物材质控制器的Tick "), this.qBu =
                    void 0, this.l9e.SetEffectGroupProgress(this.GOu, this._9e), this.l9e
                    .UpdateMaterialEffectsOnly(), this.l9e && RenderModuleController_1.RenderModuleController
                    .RemoveCharRenderShell(this.l9e)
            }, this.qBu = void 0, this.GOu = 0, this.La0 = void 0, this.GBu = void 0, this.Udn = () => {
                this.GBu = void 0, this.l9e.RemoveMaterialControllerDataGroupWithEnding(this._9e)
            }, this.FBu = void 0, this.Adn = () => {
                this.FBu = void 0, this.Entity.Disable("[SceneItemCaptureComponent.OnCaptureFinished] 捕获隐藏实体"),
                    ControllerHolder_1.ControllerHolder.CreatureController.DelayRemoveEntityFinished(this
                        .Entity)
            }
    }
    OnActivate() {
        var t;
        this.i4o = this.Entity.GetComponent(213), this.i4o && (this.vzi = this.i4o.GetInteractController(), this
            .vzi) && (t = this.Entity.GetComponent(131)) && (t.SetPawnNameKey(exports.ABSORB_PAWN_NAME_KEY),
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 4, "开始生成抓取幻象Item", ["EntityId", this.Entity
                .Id
            ]), this.Cmn())
    }
    OnDisable(t) {
        this.Ora || EffectSystem_1.EffectSystem.SetEffectHidden(this.rvi, !0)
    }
    OnClear() {
        return this.qBu && (TimerSystem_1.TimerSystem.Remove(this.qBu), this.qBu = void 0), this.La0 && (
            TimerSystem_1.TimerSystem.Remove(this.La0), this.La0 = void 0), this.GBu && (TimerSystem_1
            .TimerSystem.Remove(this.GBu), this.GBu = void 0), this.FBu && (TimerSystem_1.TimerSystem
            .Remove(this.FBu), this.FBu = void 0), !0
    }
    OnEnable() {
        this.Ora || EffectSystem_1.EffectSystem.SetEffectHidden(this.rvi, !1)
    }
    OnTick(t) {
        this.i4o?.ForceUpdate()
    }
    koe() {
        this.vao = UE.NewObject(UE.TraceSphereElement.StaticClass()), this.vao.WorldContextObject = GlobalData_1
            .GlobalData.World, this.vao.bIsSingle = !0, this.vao.bIgnoreSelf = !0, this.vao.AddObjectTypeQuery(
                QueryTypeDefine_1.KuroObjectTypeQuery.WorldStatic), this.Mao = UE.NewObject(UE
                .TraceSphereElement.StaticClass()), this.Mao.WorldContextObject = GlobalData_1.GlobalData.World,
            this.Mao.bIsSingle = !0, this.Mao.bIgnoreSelf = !0, this.Mao.SetTraceTypeQuery(QueryTypeDefine_1
                .KuroTraceTypeQuery.Water)
    }
    Cmn() {
        let e = 0;
        const i = this.Entity.GetComponent(218);
        let t = SceneItemCaptureUtility.GetCaptureInteractionRadius();
        var o = i.CreatureData.GetPbEntityInitData();
        if ((0, IComponent_1.getComponent)(o.ComponentsData, "VisionItemComponent")) {
            o = i.CreatureData.ComponentDataMap.get("Sys")
                ?.Sys;
            if (!o) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4,
                "无法找到monsterCaptureComponent数据"));
            var s = o.IIs,
                o = (this.Ldn = o.F4n, 0 < o.TIs && (t = ConfigManager_1.ConfigManager.CalabashConfig
                        .GetCalabashDevelopRewardByMonsterId(o.TIs)
                        .InteractionRadius, Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Battle", 4,
                        "服务器下发掉落幻象设置交互范围", ["MonsterId", o.TIs], ["半径", t]), ModelManager_1.ModelManager
                    .CreatureModel.GetEntityTemplate(s));
            if (!o) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "模板ID不存在", ["TemplateId",
                s
            ]));
            s = ModelManager_1.ModelManager.CreatureModel.GetEntityModel(o.BlueprintType);
            if (!s) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "无法找到EntityModel", [
                "BlueprintType", o.BlueprintType
            ]));
            e = s.ModelId
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "无法找到EComponent.VisionItemComponent");
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSceneItemVisionCaptureAdd, this.Ldn, this
            .Entity.Id);
        var r, o = new LevelGameplayActionsDefine_1.ActionSendGameplayEvent,
            s = (o.Tag = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(447475264), o.Both = !0,
                new LevelGameplayActionsDefine_1.ActionCaptureRequest),
            o = (s.SuccessEvent = o, new CodeDefineLevelConditionInfo_1.LevelConditionGroup),
            n = (o.Type = 0, GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("行为状态.位置状态.空中"));
        n && ((r = new CodeDefineLevelConditionInfo_1.LevelConditionCheckCharacterTagInfo)
                .TagId = n, r.IsContain = !1, o.Conditions.push(r)), this.vzi.AddClientInteractOption(s, o,
                "Direct", t, void 0, 0, Vector_1.Vector.Create(0, 0, 100 < t ? 100 : t)), Log_1.Log
        .CheckDebug() && Log_1.Log.Debug("Battle", 4, "最终掉落幻象设置交互范围", ["半径", t]), this.Ifr(), MathUtils_1
            .MathUtils.ComposeRotator(TempRotator, i.ActorRotationProxy, this.Gue), i.SetActorRotation(this.Gue
                .ToUeRotator(), this.constructor.name, !1);
        const a = DataTableUtil_1.DataTableUtil.GetDataTableRowFromName(0, e.toString());
        if (a)
            if (i.InitSkeletalMeshComponent(), this.Tdn = a.蓝图.ToAssetPathName(), this.Tdn = this.Tdn.substr(0,
                    this.Tdn.lastIndexOf("/")), this.Tdn = this.Tdn.concat(
                    "/CommonAnim/Death_Shoufu.Death_Shoufu"), this.l9e || (this.l9e = i.Owner
                    .AddComponentByClass(UE.CharRenderingComponent_C.StaticClass(), !1, MathUtils_1.MathUtils
                        .DefaultTransform, !1)), this.l9e) {
                let t = a.声骸掉落替换模型.ToAssetPathName();
                "" !== t ? this.Ad_ = !0 : t = a.网格体.ToAssetPathName(), ResourceSystem_1.ResourceSystem
                    .LoadAsync(t, UE.SkeletalMesh, t => {
                        this.Pdn(t, i, e, a)
                    })
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "渲染组件添加失败");
        else Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 36, "模型设置为空", ["modelId", e])
    }
    Ifr() {
        this.Mao && this.vao || this.koe();
        var t = this.Entity.GetComponent(218),
            e = t.ActorLocation,
            i = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Mao, e), this.Lz.DeepCopy(e),
                GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, -CHECK_WATER_OFFSET_Z),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Mao, this.Lz), TraceElementCommon_1
                .TraceElementCommon.SphereTrace(this.Mao, CHECK_WATER_PROFILE_KEY)),
            e = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.vao, e), this.Lz.DeepCopy(e),
                GravityUtils_1.GravityUtils.AddZnInGravityForActor(t, this.Lz, -CHECK_GROUND_OFFSET_Z),
                TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.vao, this.Lz), TraceElementCommon_1
                .TraceElementCommon.SphereTrace(this.vao, CHECK_GROUND_PROFILE_KEY));
        i && e ? (TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.Mao.HitResult, 0, this.Rdn),
                TraceElementCommon_1.TraceElementCommon.GetHitLocation(this.vao.HitResult, 0, this.Ddn), t
                .SetActorLocation((GravityUtils_1.GravityUtils.GetZnInGravityForActor(t, this.Ddn) >
                        GravityUtils_1.GravityUtils.GetZnInGravityForActor(t, this.Rdn) ? this.Ddn : this.Rdn)
                    .ToUeVector(), "SceneItemCaptureFixBornLocation", !1)) : i ? (TraceElementCommon_1
                .TraceElementCommon.GetHitLocation(this.Mao.HitResult, 0, this.Rdn), t.SetActorLocation(this.Rdn
                    .ToUeVector(), "SceneItemCaptureFixBornLocation", !1)) : e && (TraceElementCommon_1
                .TraceElementCommon.GetHitLocation(this.vao.HitResult, 0, this.Ddn), t.SetActorLocation(this.Ddn
                    .ToUeVector(), "SceneItemCaptureFixBornLocation", !1)), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Battle", 4, "掉落幻象修正坐标", ["Pos", this.Ddn])
    }
    Pdn(t, i, e, o) {
        if (this.Entity.Valid) {
            if (t instanceof UE.SkeletalMesh) {
                if (!i?.Valid) return;
                if (!this.l9e?.IsValid()) return;
                i.SkeletalMesh.SetSkeletalMesh(t), this.l9e.Init(2), this.l9e.AddComponentByCase(0, i
                        .SkeletalMesh), i.SkeletalMesh.SetHiddenInGame(!0), i.SkeletalMesh.SetForcedLOD(
                    MAX_LOD), this.MeshHalfHeight = t.GetBounds()
                    .BoxExtent.Z
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "模型加载失败！", ["ModelConfigId", e]);
            t = new SkeletalMeshEffectContext_1.SkeletalMeshEffectContext(void 0);
            t.SkeletalMeshComp = i.SkeletalMesh, this.rvi = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                    .GlobalData.World, i.Owner.D_GetTransform(), AbsorbedStartEffectPath,
                    "[SceneItemCapture.OnLoadAnimFinish]", t), 0 < o.子网格体.Num() ? ResourceSystem_1
                .ResourceSystem.LoadAsync(o.子网格体.Get(0)
                    .ToAssetPathName(), UE.SkeletalMesh, t => {
                        var e;
                        t instanceof UE.SkeletalMesh ? ((e = i.Owner.AddComponentByClass(UE
                                    .SkeletalMeshComponent.StaticClass(), !1, MathUtils_1.MathUtils
                                    .DefaultTransform, !1))
                                .SetSkeletalMesh(t), this.l9e.AddComponentByCase(7, e), e
                                .SetMasterPoseComponent(i.SkeletalMesh)) : Log_1.Log.CheckError() && Log_1.Log
                            .Error("Battle", 4, "子模型加载失败！", ["子网格体", o.子网格体]), ResourceSystem_1.ResourceSystem
                            .LoadAsync(AbsorbedStateEffectPath, UE.PD_CharacterControllerDataGroup_C, t => {
                                this.xdn(t)
                            })
                    }) : ResourceSystem_1.ResourceSystem.LoadAsync(AbsorbedStateEffectPath, UE
                    .PD_CharacterControllerDataGroup_C, t => {
                        this.xdn(t)
                    })
        }
    }
    xdn(t) {
        this.Entity.Valid && (t ? (this._9e = this.l9e.AddMaterialControllerDataGroup(t), t = t.DataMap.GetKey(
                0), this.GOu = t.LoopTime.Start, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 4,
                "开始倒计时关闭Rendering.Tick", ["EntityId", this.Entity.Id], ["Delay", this.GOu]), this.qBu =
            TimerSystem_1.TimerSystem.Delay(this.OBu, 1e3 * this.GOu, void 0,
                "SceneItemCapture Disable Tick"), this.Ad_ ? (this.Entity.GetComponent(218)
                .SkeletalMesh.SetHiddenInGame(!1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle",
                    4, "生成抓取幻象Item结束", ["EntityId", this.Entity.Id]), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnSceneItemVisionCaptureAddFinish, this.Ldn, this.Entity.Id
                    )) : ResourceSystem_1.ResourceSystem.LoadAsync(this.Tdn, UE.AnimationAsset, t => {
                this.wdn(t)
            })) : Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "无法找到收服材质效果", [
            "AbsorbedStateEffectPath", AbsorbedStateEffectPath
        ]))
    }
    wdn(t) {
        if (this.Entity.Valid)
            if (t) {
                const e = this.Entity.GetComponent(218)
                    .SkeletalMesh;
                e.PlayAnimation(t, !1), e.SetPosition(0), e.SetPlayRate(0), e.SetHiddenInGame(!1), this.La0 =
                    TimerSystem_1.TimerSystem.Delay(() => {
                        this.La0 = void 0, this.Entity.Valid && (Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                                "Battle", 101, "延迟停止Tick，SceneItem动画已就绪", ["EntityId", this.Entity.Id]),
                            e.SetComponentTickEnabled(!1))
                    }, 300, void 0, "SceneItemCapture DisableAnimTick"), Log_1.Log.CheckDebug() && Log_1.Log
                    .Debug("Battle", 4, "生成抓取幻象Item结束", ["EntityId", this.Entity.Id]), EventSystem_1.EventSystem
                    .Emit(EventDefine_1.EEventName.OnSceneItemVisionCaptureAddFinish, this.Ldn, this.Entity.Id)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 4, "无法找到收服动画Death_Shoufu", ["path", this
                .Tdn
            ])
    }
    ExecuteCapture(t, e) {
        let i = e;
        i || (s = this.Entity.GetComponent(218), i = s.ActorLocationProxy);
        var o, s = Global_1.Global.BaseCharacter.CharacterActorComponent;
        SceneItemCaptureUtility.IsMotorDriving() || ((o = Vector_1.Vector.Create(i))
            .SubtractionEqual(s.ActorLocationProxy), MathUtils_1.MathUtils.LookRotationUpFirst(o, s.MoveComp
                ?.GravityUp ?? Vector_1.Vector.UpVectorProxy, this.az), this.az.Rotator(this.Gue), s.Entity
            .GetComponent(50)
            ?.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy), s.SetActorRotation(this.Gue.ToUeRotator(),
                this.constructor.name, !1)), this.Ldn !== SpecialDropEntityConfigId && ((o = s.Entity
            .GetComponent(45)) && o.BeginSkillAsync(SceneItemCaptureUtility.GetActionId(), {
            Target: this.Entity,
            Reason: "SceneItemCaptureComponent.ExecuteCapture",
            ExtraTargetLocation: e?.ToUeVector()
        }), o = s.Entity.Id, BlackboardController_1.BlackboardController.SetVectorValueByEntity(o,
            "ShoufuLocation", i.X, i.Y, i.Z)), this.AfterCapture()
    }
    GetEffectHandle() {
        return this.rvi
    }
    AfterCapture(t = !1) {
        this.Ora = !0;
        var e = this.Entity.GetComponent(132);
        e && e.CloseInteract("触发收复后关闭交互"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnSceneItemVisionCaptureRemove, this.Ldn, this.Entity.Id), t ? (EffectSystem_1.EffectSystem
            .IsValid(this.rvi) && EffectSystem_1.EffectSystem.StopEffectById(this.rvi, "开始收服，关闭特效", !1),
            this.l9e.RemoveMaterialControllerDataGroup(this._9e), this.Adn()) : (this.GBu = TimerSystem_1
            .TimerSystem.Delay(this.Udn, this.Idn), this.FBu = TimerSystem_1.TimerSystem.Delay(this.Adn,
                this.ydn), EffectSystem_1.EffectSystem.IsValid(this.rvi) && EffectSystem_1.EffectSystem
            .StopEffectById(this.rvi, "开始收服，关闭特效", !1), RenderModuleController_1.RenderModuleController
            .AddCharRenderShell(this.l9e))
    }
};
SceneItemCaptureComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(160)], SceneItemCaptureComponent),
    exports.SceneItemCaptureComponent = SceneItemCaptureComponent;
//# sourceMappingURL=SceneItemCaptureComponent.js.map
