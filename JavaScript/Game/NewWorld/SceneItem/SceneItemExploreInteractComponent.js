"use strict";
var SceneItemExploreInteractComponent_1, __decorate = this && this.__decorate || function (t, e, i, o) {
    var n, r = arguments.length,
        s = r < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(t, e, i, o);
    else
        for (var a = t.length - 1; 0 <= a; a--)(n = t[a]) && (s = (r < 3 ? n(s) : 3 < r ? n(e, i, s) : n(e, i)) ||
            s);
    return 3 < r && s && Object.defineProperty(e, i, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemExploreInteractComponent = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    ExploreSkillInteractById_1 = require("../../../Core/Define/ConfigQuery/ExploreSkillInteractById"),
    GlobalConfigFromCsvByName_1 = require("../../../Core/Define/ConfigQuery/GlobalConfigFromCsvByName"),
    QueryTypeDefine_1 = require("../../../Core/Define/QueryTypeDefine"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    CameraController_1 = require("../../Camera/CameraController"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    LevelGamePlayController_1 = require("../../LevelGamePlay/LevelGamePlayController"),
    LevelGeneralContextDefine_1 = require("../../LevelGamePlay/LevelGeneralContextDefine"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../Module/SceneTeam/SceneTeamController"),
    SceneInteractionManager_1 = require("../../Render/Scene/Interaction/SceneInteractionManager"),
    ActorUtils_1 = require("../../Utils/ActorUtils"),
    SceneItemMoveComponent_1 = require("./Common/Component/SceneItemMoveComponent"),
    CustomConditionDefine_1 = require("./ExploreInteractiveCondition/CustomConditionDefine"),
    OUTLET_ANGLE_LIMIT_COS_VALUE = Math.cos(30 / 180 * Math.PI),
    DEFAULT_MAX_DISTANCE = 60,
    OVERWRITE_HOOK_LOCATION_KEY = "OverwriteLocation",
    manipulateInteractPointPointStateTagMap = new Map([
        [0, -422517001],
        [1, 1725677503],
        [2, -1335742570],
        [3, 968645625]
    ]);
class HangPointData {
    constructor(t, e) {
        this.HangPointActor = t, this.HangPointDir = e
    }
}
let SceneItemExploreInteractComponent = SceneItemExploreInteractComponent_1 =
    class SceneItemExploreInteractComponent extends EntityComponent_1.EntityComponent {
        constructor() {
            super(...arguments), this.Lo = void 0, this.Hte = void 0, this.EIe = void 0, this.Oln = void 0, this
                .vtn = void 0, this.Gce = void 0, this.YO = void 0, this.Lie = void 0, this.ac = 4, this.Trl =
                void 0, this.Hfn = void 0, this.Gal = -1, this.Oal = void 0, this.HangPointData = new Set, this
                .IsMoving = !1, this.kal = void 0, this.Nal = void 0, this.AttachParent = void 0, this.DKo = [],
                this.Fal = void 0, this.Jzl = void 0, this.Zzl = !1, this.ih0 = void 0, this.Evl = void 0, this
                .Xbm = !1, this.Ybm = void 0, this.aln = void 0, this.Rhl = void 0, this._sr = new Set, this.d4l =
                new Set, this.m4l = new Set, this.C4l = new Set, this.Ui_ = Vector_1.Vector.Create(50, 50, 150),
                this.Di_ = void 0, this.Rnn = () => {
                    var t = this.Hte.GetInteractionMainActor();
                    switch (t && (t = t.GetActorByKey(OVERWRITE_HOOK_LOCATION_KEY)) && (this.Evl = Vector_1.Vector
                            .Create(t.D_K2_GetActorLocation())), this.Lo.Option.Type) {
                        case IComponent_1.EExploreSkillInteractType.PullGiant:
                        case IComponent_1.EExploreSkillInteractType.StatueInteractPoint:
                        case IComponent_1.EExploreSkillInteractType.QuantumDiffusion:
                            this.zbm(0);
                            break;
                        case IComponent_1.EExploreSkillInteractType.PullStatue:
                            this.Val()
                    }
                }, this.GUe = (t, e, i) => {
                    var o = this.g4l(e);
                    this.f4l(e) && o && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this
                        .GUe)
                }, this.eln = t => {
                    switch (this.Lo.Option.Type) {
                        case IComponent_1.EExploreSkillInteractType.PullGiant:
                        case IComponent_1.EExploreSkillInteractType.StatueInteractPoint:
                        case IComponent_1.EExploreSkillInteractType.RagDollCrushingRock:
                        case IComponent_1.EExploreSkillInteractType.RagDollDestroySolidRock:
                        case IComponent_1.EExploreSkillInteractType.LonelyDollPollutant:
                        case IComponent_1.EExploreSkillInteractType.QuantumDiffusion:
                        case IComponent_1.EExploreSkillInteractType.MechascoutDrag:
                        case IComponent_1.EExploreSkillInteractType.Custom:
                            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                .OnOverlapSceneItemExploreInteractRange, t, this)
                    }
                    this.Ybm && (this.Ybm.SetListenerEnable(t), t ? this.Jbm(this.Ybm.CheckCondition()) : this
                    .Zbm())
                }, this.Jbm = t => {
                    this.Xbm = !t, this.zbm(t ? 0 : 2)
                }
        }
        get Bi_() {
            if (!this.Di_) {
                var t = GlobalConfigFromCsvByName_1.configGlobalConfigFromCsvByName.GetConfig(
                    "FloatStatue.BoundSize");
                if (t) {
                    var e = t.Value.split(",");
                    if (e.length !== this.Ui_.Tuple.length) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem",
                        31, "雕像移动射线检测盒体FloatStatue.BoundSize配置错误,非x,y,z形式", ["Value", t.Value]);
                    else
                        for (let t = 0; t < this.Ui_.Tuple.length; t++) this.Ui_.Tuple[t] = 100 * parseFloat(e[t]) /
                            2
                }
                this.Di_ = UE.NewObject(UE.TraceBoxElement.StaticClass()), this.Di_.WorldContextObject = this.Hte
                    .Owner, this.Di_.bIsSingle = !1, this.Di_.bIgnoreSelf = !0, this.Di_.SetTraceTypeQuery(
                        QueryTypeDefine_1.KuroTraceTypeQuery.Visible);
                var i = SceneInteractionManager_1.SceneInteractionManager.Get()
                    .GetSceneInteractionAllActorsInLevel(this.Hte.GetSceneInteractionLevelHandleId());
                for (let t = 0; t < i.Num(); t++) this.Di_.ActorsToIgnore.Add(i.Get(t));
                this.Di_.DrawTime = .5, TraceElementCommon_1.TraceElementCommon.SetBoxHalfSize(this.Di_, this.Ui_
                    .ToUeVector())
            }
            return this.Di_.SetDrawDebugTrace(SceneItemExploreInteractComponent_1.StatueTraceDebug ? 1 : 0), this
                .Di_
        }
        get Location() {
            return this.Evl ?? this.Hte.ActorLocationProxy
        }
        get CreatureDataId() {
            return this.EIe.GetCreatureDataId()
        }
        get IsLocked() {
            return this.Oln.IsLocked
        }
        get IsForbidden() {
            return this.Xbm
        }
        get InteractActions() {
            switch (this.Lo.Option.Type) {
                case IComponent_1.EExploreSkillInteractType.PullGiant:
                case IComponent_1.EExploreSkillInteractType.Custom:
                case IComponent_1.EExploreSkillInteractType.QuantumDiffusion:
                    return this.Lo.Option.Actions;
                case IComponent_1.EExploreSkillInteractType.MechascoutDrag:
                    return this.Lo.Option.FinishedActions;
                default:
                    return
            }
        }
        get OnlineTypeCanInteract() {
            return LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(this.Hfn)
        }
        get Type() {
            return this.Lo?.Option.Type
        }
        get MechascoutDragOption() {
            if (this.Lo?.Option.Type === IComponent_1.EExploreSkillInteractType.MechascoutDrag) return this.Lo
                .Option
        }
        GetUeDragType() {
            var t = this.MechascoutDragOption;
            if (!t) return 2;
            switch (t.DragType.Type) {
                case IComponent_1.EMechascoutDragType.Instant:
                    return 1;
                case IComponent_1.EMechascoutDragType.LongPress:
                    return 0;
                default:
                    return 2
            }
        }
        FindNearestTriggerPoint(n) {
            var t = this.MechascoutDragOption;
            if (t) {
                var r = t.TriggerPointList;
                let i = void 0,
                    o = MathUtils_1.MathUtils.MaxFloat;
                for (let t = 0, e = r.length; t < e; t++) {
                    var s, a = ModelManager_1.ModelManager.CreatureModel.GetEntityData(r[t]);
                    a?.Transform && (a = a.Transform.Pos, a = Vector_1.Vector.Create(a.X ?? 0, a.Y ?? 0, a.Z ?? 0),
                        (s = Vector_1.Vector.DistSquared(n, a)) < o) && (o = s, i = a)
                }
                return i
            }
        }
        get ExploreSkillUiResource() {
            return this.Lo?.ExploreSkillUiResource
        }
        OnInitData(t) {
            var t = t.GetParam(SceneItemExploreInteractComponent_1)[0],
                t = (this.Lo = t, this.Lo.PlayerStateRestritionId && (t = {
                    Type: "CheckPlayerStateRestriction",
                    RestrictionId: this.Lo.PlayerStateRestritionId
                }, this.YO = {
                    Type: 0,
                    Conditions: [t]
                }), this.Lo.Option);
            return t.Type === IComponent_1.EExploreSkillInteractType.QuantumDiffusion && t.NeedFollowShooter && (
                this.Ybm = (0, CustomConditionDefine_1.createConditionListener)(0, this.Jbm)), !0
        }
        OnStart() {
            this.Hte = this.Entity.GetComponent(218), this.EIe = this.Entity.GetComponent(0), this.Oln = this.Entity
                .GetComponent(144), this.Lie = this.Entity.GetComponent(212), EventSystem_1.EventSystem
                .OnceWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn),
                this.Lo.Option.Type !== IComponent_1.EExploreSkillInteractType.PullStatue && this.Disable(
                    "非拉取雕像类型不用tick"), this.Lrl();
            var t = this.EIe?.GetBaseInfo();
            switch (this.Hfn = t?.OnlineInteractType, this.Lo.Option.Type) {
                case IComponent_1.EExploreSkillInteractType.PullGiant:
                case IComponent_1.EExploreSkillInteractType.StatueInteractPoint:
                case IComponent_1.EExploreSkillInteractType.RagDollCrushingRock:
                case IComponent_1.EExploreSkillInteractType.RagDollDestroySolidRock:
                case IComponent_1.EExploreSkillInteractType.LonelyDollPollutant:
                case IComponent_1.EExploreSkillInteractType.QuantumDiffusion:
                case IComponent_1.EExploreSkillInteractType.MechascoutDrag:
                case IComponent_1.EExploreSkillInteractType.Custom:
                    this.vtn = this.Entity.GetComponent(93), this.vtn?.Valid && this.vtn.AddOnPlayerOverlapCallback(
                        this.eln);
                    break;
                case IComponent_1.EExploreSkillInteractType.PullStatue:
                    this.Gce = this.Entity.GetComponent(142)
            }
            return this.p4l(), !0
        }
        OnEnd() {
            return EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) && EventSystem_1
                .EventSystem.Remove(EventDefine_1.EEventName.AddEntity, this.GUe), this.Ybm?.Clear(), !(this.Ybm =
                    void 0)
        }
        p4l() {
            if (this.Lo?.IgnoresCollisionCfg) {
                this.aln = UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
                    .KuroActorSubsystem.StaticClass());
                var t = this.Lo.IgnoresCollisionCfg;
                for (const n of t.IgnoreEntitys) {
                    var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n);
                    e && e.Valid && e.Entity && e.Entity.Valid ? this.m4l.add(e.Entity) : this.C4l.add(n)
                }
                0 < this.C4l.size && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.AddEntity, this.GUe) ||
                    EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AddEntity, this.GUe));
                for (const r of t.IgnoreActors) {
                    var i = r.PathName.split(".")[1] + "." + r.PathName.split(".")[2],
                        o = this.aln.GetActor(new UE.FName(i));
                    o ? this._sr.add(o) : this.d4l.add(i)
                }
                0 < this.d4l.size && (this.Rhl = t => {
                    var e = t?.toString();
                    e && this.d4l.has(e) && (this.d4l.delete(e), e = this.aln?.GetActor(t)) && this._sr.add(
                        e), 0 === this.d4l.size && this.aln?.OnAddToSubsystem.Remove(this.Rhl)
                }, this.aln.OnAddToSubsystem.Add(this.Rhl))
            }
        }
        CheckTraceResult(t, e) {
            if (t)
                for (let t = 0; t < e.HitResult.Actors.Num(); t++) {
                    var i = e.HitResult.Actors.Get(t);
                    if (void 0 !== i && !this._sr.has(i)) {
                        let t = void 0;
                        if (!((t = (UE.KuroStaticLibrary.IsImplementInterface(i.GetClass(), UE
                                        .BPI_CreatureInterface_C.StaticClass()) ? ActorUtils_1.ActorUtils :
                                    ModelManager_1.ModelManager.SceneInteractionModel)
                                .GetEntityByActor(i)) && this.m4l.has(t.Entity) || t?.Entity === this.Entity))
                            return !0
                    }
                }
            return !1
        }
        OnTick(t) {
            this.Lo.Option.Type === IComponent_1.EExploreSkillInteractType.PullStatue && this.Hal(t)
        }
        Lrl() {
            switch (this.Lo.Option.Type) {
                case IComponent_1.EExploreSkillInteractType.PullGiant:
                    this.Trl = -611134292;
                    break;
                case IComponent_1.EExploreSkillInteractType.StatueInteractPoint:
                    this.Trl = -2047045017;
                    break;
                case IComponent_1.EExploreSkillInteractType.RagDollCrushingRock:
                    this.Trl = -798481435;
                    break;
                case IComponent_1.EExploreSkillInteractType.RagDollDestroySolidRock:
                    this.Trl = -154105489;
                    break;
                case IComponent_1.EExploreSkillInteractType.LonelyDollPollutant:
                    this.Trl = 795459287;
                    break;
                case IComponent_1.EExploreSkillInteractType.QuantumDiffusion:
                    this.Trl = -861653675;
                    break;
                case IComponent_1.EExploreSkillInteractType.MechascoutDrag:
                    this.Trl = 1702161495;
                    break;
                case IComponent_1.EExploreSkillInteractType.Custom:
                    var t = this.Lo.Option.LockConfigId,
                        t = ExploreSkillInteractById_1.configExploreSkillInteractById.GetConfig(t)
                        ?.Tag;
                    t && (this.Trl = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(t))
            }
        }
        get MarkTagId() {
            return this.Trl
        }
        Val() {
            var t;
            this.Lo && this.Lo.Option.Type === IComponent_1.EExploreSkillInteractType.PullStatue && ((t =
                ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.Lo.Option
                    .StatueInteractPointId)) && t.Entity ? (this.Oal = t.Entity.GetComponent(164), (this.Oal
                    .AttachParent = this)
                .eJl()) : (this.Gal = this.Lo.Option.StatueInteractPointId, EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.AddEntity, this.GUe)))
        }
        eJl() {
            if (this.Oal && this.Lo && this.Lo.Option.Type === IComponent_1.EExploreSkillInteractType.PullStatue) {
                var t = this.Oal.HangingPoints;
                if (void 0 === t || 4 !== t.length) Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                    "[SceneItemExploreInteractComponent]雕像交互点挂点数量不正确", ["PbDataId", this.Lo.Option
                        .StatueInteractPointId
                    ]);
                else {
                    this.HangPointData.clear();
                    for (const n of t) {
                        var e = (this.Hte?.GetInteractionMainActor())
                            .GetActorByKey(n);
                        if (void 0 === e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 31,
                            "[SceneItemExploreInteractComponent]雕像交互点挂点不存在", ["PbDataId", this.Lo.Option
                                .StatueInteractPointId
                            ], ["PointKey", n]));
                        var i = Vector_1.Vector.Create(e.D_K2_GetActorLocation()),
                            o = Vector_1.Vector.Create(this.Hte.ActorLocationProxy);
                        i.Subtraction(o, o), o.Z = 0, o.Normalize(), this.HangPointData.add(new HangPointData(e, o))
                    }
                }
            }
        }
        g4l(t) {
            if (!(0 < this.HangPointData.size)) {
                if (!t?.Valid) return !1;
                t = t.Entity.GetComponent(0);
                if (this.Gal !== t?.GetPbDataId()) return !1;
                this.Lo.Option.Type === IComponent_1.EExploreSkillInteractType.PullStatue && this.Val()
            }
            return !0
        }
        f4l(t) {
            return 0 === this.C4l.size || !!t?.Valid && (this.C4l.has(t.PbDataId) && (this.m4l.add(t.Entity), this
                .C4l.delete(t.PbDataId)), 0 === this.C4l.size)
        }
        get PullTime() {
            switch (this.Lo.Option.Type) {
                case IComponent_1.EExploreSkillInteractType.PullGiant:
                case IComponent_1.EExploreSkillInteractType.StatueInteractPoint:
                    return this.Lo.Option.PullTime;
                default:
                    return -1
            }
        }
        get MatchRoleOption() {
            return this.Lo?.MatchRoleOption
        }
        OnClear() {
            return this.vtn?.RemoveOnPlayerOverlapCallback(this.eln), !0
        }
        CheckCondition() {
            return void 0 === this.YO || ControllerHolder_1.ControllerHolder.LevelGeneralController
                .CheckConditionNew(this.YO, this.Hte.Owner, LevelGeneralContextDefine_1.EntityContext.Create(this
                    .Entity.Id))
        }
        TypeSpecialCheck() {
            return this.Lo.Option.Type !== IComponent_1.EExploreSkillInteractType.StatueInteractPoint || this.jal()
        }
        TryChangeManipulateInteractPointState(t) {
            this.Xbm || this.zbm(t)
        }
        zbm(t) {
            this.Valid && this.ac !== t && (this.Lie.RemoveTag(manipulateInteractPointPointStateTagMap.get(this
                .ac)), this.ac = t, this.Lie.AddTag(manipulateInteractPointPointStateTagMap.get(this.ac)))
        }
        GetLockWeight(t) {
            var e = this.Lo?.SearchTargetCfg;
            if (!e) return 0;
            switch (e.Type) {
                case IComponent_1.EExploreSkillSearchTargetCfg.EnterScreenWeight:
                    return e.Weight;
                case IComponent_1.EExploreSkillSearchTargetCfg.AngleWeight:
                    return this.CalcAngleWeight(t);
                default:
                    return 0
            }
        }
        CalcAngleWeight(t) {
            var e = this.Lo.SearchTargetCfg,
                i = this.Hte.ActorLocationProxy,
                o = Vector_1.Vector.Create(i),
                n = (o.SubtractionEqual(t), o.Normalize(), Vector_1.Vector.Create());
            CameraController_1.CameraController.MainModel.CameraRotator.Vector(n), n.Normalize();
            let r = -MathUtils_1.MathUtils.MaxFloat;
            var s = Vector_1.Vector.DotProduct(o, n);
            for (const a of e.AngleWeight) s > Math.cos(a.Angle / 180 * Math.PI) && (r = a.Weight);
            return r === -MathUtils_1.MathUtils.MaxFloat ? -MathUtils_1.MathUtils.MaxFloat : (o = Vector_1.Vector
                .Dist(i, t) / 100, n = DEFAULT_MAX_DISTANCE - o < 1 ? 1 : DEFAULT_MAX_DISTANCE - o, r * n)
        }
        Hal(t) {
            if (void 0 === this.Oal) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Temp", 31,
                "[SceneItemExploreInteractComponent]雕像交互点未初始化", ["PbDataId", this.EIe?.GetPbDataId()]);
            else if (0 !== this.HangPointData.size) {
                var i = Global_1.Global.BaseCharacter,
                    i = Vector_1.Vector.Create(i?.D_K2_GetActorLocation()),
                    o = Vector_1.Vector.Create(this.Hte.ActorLocationProxy);
                i.Subtraction(this.Hte.ActorLocationProxy, o), o.Z = 0, o.Normalize();
                let t = -MathUtils_1.MathUtils.MaxFloat,
                    e = void 0;
                for (const r of this.HangPointData) {
                    var n = Vector_1.Vector.DotProduct(r.HangPointDir, o);
                    n > t && (t = n, e = r.HangPointActor)
                }
                void 0 !== e && (this.Oal.AttachStatueInteractPoint = e)
            }
        }
        StartMove(t, e, i) {
            if (void 0 !== this.kal) {
                var o = new SceneItemMoveComponent_1.MoveTarget(t, i);
                this.IsMoving = !0, this.Lie?.HasTag(180377415) || this.Lie?.AddTag(180377415), this.Gce
                    .AddMoveTarget(o);
                const n = () => {
                    this.Lie?.HasTag(180377415) && this.Lie?.RemoveTag(180377415), this.IsMoving = !1, this.kal
                        .RequestMatchOutlet(this.Entity, t, e), this.kal = void 0, this.Gce
                        .RemoveStopMoveCallback(n), this.eJl()
                };
                this.Gce.AddStopMoveCallback(n), this.Gce.AddSimpleRotation(this.Hte.Owner, this.Hte
                    .ActorRotationProxy, e, i)
            }
        }
        StartInteractPullStatue() {
            this.Zzl = !0, this.Jzl = this.Fal
        }
        EndInteractPullStatue() {
            this.Zzl = !1, this.Jzl = void 0
        }
        TraceToOutlet(t, e) {
            var i = Vector_1.Vector.Create(this.Hte.ActorLocationProxy),
                i = (i.Z += this.Ui_.Z, TraceElementCommon_1.TraceElementCommon.SetStartLocation(this.Bi_, i), t
                    .Z += this.Ui_.Z, TraceElementCommon_1.TraceElementCommon.SetEndLocation(this.Bi_, t),
                    TraceElementCommon_1.TraceElementCommon.SetBoxOrientation(this.Bi_, e), TraceElementCommon_1
                    .TraceElementCommon.BoxTrace(this.Bi_, "[StatueInteractBoxTrace]"));
            if (i)
                for (let t = 0; t < this.Bi_.HitResult.Actors.Num(); t++) {
                    var o = this.Bi_.HitResult.Actors.Get(t);
                    if (void 0 !== o) {
                        let t = void 0;
                        o = (t = (UE.KuroStaticLibrary.IsImplementInterface(o.GetClass(), UE.BPI_CreatureInterface_C
                                        .StaticClass()) ? ActorUtils_1.ActorUtils : ModelManager_1.ModelManager
                                    .SceneInteractionModel)
                                .GetEntityByActor(o))
                            ?.Entity?.GetComponent(300);
                        if (!t || !o) return !0
                    }
                }
            return !1
        }
        get HangingPoints() {
            if (this.Lo.Option.Type === IComponent_1.EExploreSkillInteractType.StatueInteractPoint) return this.Lo
                .Option.HangingPointList
        }
        set AttachStatueInteractPoint(t) {
            this.Nal !== t && (void 0 !== this.Nal && this.Hte?.Owner?.K2_DetachFromActor(1, 1, 1), void 0 !== (this
                .Nal = t)) && this.Hte?.Owner?.K2_AttachToActor(t, void 0, 2, 2, 1, !1)
        }
        get AttachStatueInteractPoint() {
            return this.Nal
        }
        MoveToOutlet() {
            var t, e, i;
            this.Type === IComponent_1.EExploreSkillInteractType.StatueInteractPoint && void 0 !== this
                .AttachParent && (t = Vector_1.Vector.Create(this.Jzl.GetMatchLocation(this.AttachParent.Entity)),
                    e = Rotator_1.Rotator.Create(this.Jzl.GetMatchRotation(this.AttachParent.Entity)), i = Vector_1
                    .Vector.Dist(this.Location, t), i = Math.min(i / ModelManager_1.ModelManager
                        .ManipulateInteractModel.StatueInteractMoveSpeed, ModelManager_1.ModelManager
                        .ManipulateInteractModel.StatueInteractMaxMoveTime), this.AttachParent.kal = this.Jzl, this
                    .Jzl.EntityInSocket = this.AttachParent.Entity, this.AttachParent.StartMove(t, e, i), this.Fal =
                    void 0)
        }
        jal() {
            if (this.Zzl) return !1;
            if (void 0 === this.AttachParent || this.AttachParent.IsMoving) return !1;
            if (this.Oln?.IsLocked) return !1;
            if (this.Lie?.HasTag(-709838471)) return !1;
            var t = this.AttachParent.Entity.GetComponent(144);
            if (void 0 === t || t.IsLocked) return !1;
            t = this.AttachParent.Entity.GetComponent(212);
            if (void 0 === t || t.HasTag(-709838471)) return !1;
            t = this.AttachParent.Entity.GetComponent(218);
            if (void 0 === t) return !1;
            var e = this.AttachParent.MatchRoleOption;
            if (e && 0 < e?.length && !SceneTeamController_1.SceneTeamController.IsMatchRoleOption(e)) return !1;
            e = Global_1.Global.BaseCharacter?.GetEntityNoBlueprint()
                ?.GetComponent(3);
            if (void 0 === e) return !1;
            this.Fal = void 0;
            var t = Vector_1.Vector.Create(t.ActorLocationProxy),
                i = Vector_1.Vector.Create(e.ActorLocationProxy),
                e = Vector_1.Vector.Dist2D(t, i),
                o = (ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(e, 15, this.DKo), Vector_1.Vector
                    .Create(t));
            o.SubtractionEqual(i), o.Z = 0, o.Normalize();
            let n = MathUtils_1.MathUtils.MaxFloat;
            for (const _ of this.DKo) {
                var r = _.Entity?.GetComponent(300);
                if (void 0 !== r && (!r.EntityInSocket && r.TryMatch(this.AttachParent.Entity))) {
                    var s = _.Entity?.GetComponent(218);
                    if (void 0 !== s) {
                        var a = Vector_1.Vector.Create(s.ActorLocationProxy),
                            a = (a.SubtractionEqual(i), a.Z = 0, a.Normalize(), Vector_1.Vector.DotProduct(o, a)),
                            h = ModelManager_1.ModelManager.ManipulateInteractModel?.StatueInteractCheckAngle;
                        let t = OUTLET_ANGLE_LIMIT_COS_VALUE;
                        a < (t = void 0 !== h && 0 < h ? Math.cos(h / 180 * Math.PI) : t) || (a = Vector_1.Vector
                            .Dist2D(i, s.ActorLocationProxy)) > n || (h = r.GetMatchLocation(this.AttachParent
                                .Entity), s = r.GetMatchRotation(this.AttachParent.Entity), this.AttachParent
                            .TraceToOutlet(h, s)) || (n = a, this.Fal = r)
                    }
                }
            }
            return void 0 !== this.Fal
        }
        SaveAndDisableActorCollision() {
            if (void 0 === this.ih0) {
                var t = this.Hte?.Owner;
                if (t?.IsValid()) {
                    this.ih0 = new Map;
                    this.ih0.set(t, t.GetActorEnableCollision()), t.SetActorEnableCollision(!1);
                    var e = (0, puerts_1.$ref)(void 0),
                        i = (t.GetAttachedActorDescendants(e, !0), (0, puerts_1.$unref)(e));
                    for (let t = 0, e = i.Num(); t < e; t++) {
                        var o = i.Get(t);
                        o?.IsValid() && (this.ih0.set(o, o.GetActorEnableCollision()), o.SetActorEnableCollision(!
                            1))
                    }
                }
            }
        }
        RestoreActorCollision() {
            if (void 0 !== this.ih0) {
                for (var [t, e] of this.ih0) t?.IsValid() && t.SetActorEnableCollision(e);
                this.ih0 = void 0
            }
        }
        Zbm() {
            this.Xbm = !1, this.zbm(0)
        }
    };
SceneItemExploreInteractComponent.StatueTraceDebug = !1, SceneItemExploreInteractComponent =
    SceneItemExploreInteractComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(164)],
        SceneItemExploreInteractComponent), exports.SceneItemExploreInteractComponent =
    SceneItemExploreInteractComponent;
//# sourceMappingURL=SceneItemExploreInteractComponent.js.map
