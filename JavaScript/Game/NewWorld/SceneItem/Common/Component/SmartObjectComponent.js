"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var h, n = arguments.length,
        r = n < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(h = t[o]) && (r = (n < 3 ? h(r) : 3 < n ? h(e, i, r) : h(e, i)) || r);
    return 3 < n && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SmartObjectComponent = exports.MAMMOTH_SLIDE_MONSTER_KEY = exports.MAMMOTH_SLIDE_TYPE_KEY = exports.MOVE_TARGET_KEY = void 0;
const UE = require("ue"),
    AudioController_1 = require("../../../../../Core/Audio/AudioController"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    Global_1 = require("../../../../Global"),
    LevelGamePlayController_1 = require("../../../../LevelGamePlay/LevelGamePlayController"),
    LevelGeneralContextDefine_1 = require("../../../../LevelGamePlay/LevelGeneralContextDefine"),
    SceneItemSplineMoveTaskUtils_1 = require("../../../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTaskUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    TimeOfDayDefine_1 = require("../../../../Module/TimeOfDay/TimeOfDayDefine"),
    TimeOfDayModel_1 = require("../../../../Module/TimeOfDay/TimeOfDayModel"),
    CharacterNameDefines_1 = require("../../../Character/Common/CharacterNameDefines"),
    CharacterUnifiedStateTypes_1 = require("../../../Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    SceneItemActorComponent_1 = require("../../SceneItemActorComponent"),
    SceneItemMoveComponent_1 = require("./SceneItemMoveComponent");
exports.MOVE_TARGET_KEY = "VisionDisplayTarget", exports.MAMMOTH_SLIDE_TYPE_KEY = "IsMammothSlide", exports.MAMMOTH_SLIDE_MONSTER_KEY = "IsMammothSlideMonster";
let SmartObjectComponent = class SmartObjectComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.Hte = void 0, this.vtn = void 0, this.Gce = void 0, this.k_n = void 0, this.F_n = [], this.V_n = !1, this.sEl = !1, this.aEl = void 0, this.lEl = !1, this.hEl = !1, this._El = void 0, this.uEl = void 0, this.cEl = void 0, this.mEl = -1, this.cka = -1, this.dEl = -1, this.Ntf = void 0, this.Vtf = !1, this.Zhn = !1, this.Htf = !1, this.BSg = !0, this.SNf = !1, this.S3f = void 0, this.vVf = void 0, this.ZRg = void 0, this.H_n = (t, e) => {
            var i, e = e.Entity;
            0 <= this.k_n.ExcludeEntities?.indexOf(e.GetComponent(0).GetPbDataId()) || this.j_n(e) && (i = this.F_n.indexOf(e), t ? i < 0 && this.F_n.push(e) : 0 <= i && this.F_n.splice(i, 1))
        }, this.Etn = t => {
            this.Zhn !== t && (this.Zhn = t, this.Zsf())
        }, this.kXt = () => {
            this.Htf = !1, this.RDg()
        }, this.xXf = () => {
            var t, e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(58);
            e?.HideHighlightExploreSkill(), e?.ShowHighlightExploreSkill(this.hgf ? 6008 : 1007, -1, !1), this.Ntf && (e = this.Ntf.IsBornInTargetPoint ? -27677719 : 1740921780, t = this.BXf?.GetComponent(217) ?? this.Q1g?.GetComponent(217)) && (this.hgf ? (t.AddTag(e), t.AddTag(-1221688283), this.Q1g = this.BXf) : (t.RemoveTag(e), t.RemoveTag(-1221688283), this.Q1g = void 0))
        }, this.Szo = () => {
            var t, e, i;
            this.Ntf && (t = this.BXf?.GetComponent(217), e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t && (i = this.Ntf.IsBornInTargetPoint ? -27677719 : 1740921780, 6008 === ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId ? t.HasTag(i) || (t.AddTag(i), t.AddTag(-1221688283)) : (t.RemoveTag(i), t.RemoveTag(-1221688283))), 1007 === ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId ? ControllerHolder_1.ControllerHolder.FormationDataController.HasPlayerTag(e, -1221688283) || ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(e, -1221688283) : ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(e, -1221688283))
        }, this.Q1g = void 0, this.W_n = () => {
            var t, e;
            this.V_n && void 0 !== (t = this.k_n.AlertSound) && (e = Global_1.Global.BaseCharacter, AudioController_1.AudioController.PostEvent(t, e))
        }, this.K_n = (t, e) => {
            e === CharacterUnifiedStateTypes_1.ECharMoveState.WalkStop || e === CharacterUnifiedStateTypes_1.ECharMoveState.RunStop || e === CharacterUnifiedStateTypes_1.ECharMoveState.SprintStop ? this.V_n = !1 : e !== CharacterUnifiedStateTypes_1.ECharMoveState.Walk && e !== CharacterUnifiedStateTypes_1.ECharMoveState.Run && e !== CharacterUnifiedStateTypes_1.ECharMoveState.Sprint || (this.V_n = !0)
        }, this.$Dl = t => {
            t ? "ByGameTime" === this._El && this.CEl() : "ByGameTime" === this._El && this.Gce?.StopMove()
        }, this.Rnn = () => {
            this.Gce.ForceSyncing = !0, this.Hte?.IsMoveAutonomousProxy && this.hEl && "ByGameTime" === this._El && this.CEl()
        }, this.gEl = () => {
            "ByGameTime" === this._El && (this.Gce.StopMove(), this.CEl(!0))
        }
    }
    OnStart() {
        var t;
        return this.EIe = this.Entity.GetComponent(0), this.Hte = this.Entity.GetComponent(214), this.vtn = this.Entity.GetComponent(91), this.Gce = this.Entity.GetComponent(139), this.Hte && (t = (this.Hte.CreatureData?.GetPbEntityInitData())?.ComponentsData) && (this.k_n = (0, IComponent_1.getComponent)(t, "AiAlertNotifyComponent"), this.k_n && this.Q_n(), this.aEl = (0, IComponent_1.getComponent)(t, "SceneItemAiComponent"), this.aEl && this.pEl(), this.Ntf = (0, IComponent_1.getComponent)(t, "VisionDisplayComponent"), this.Ntf) && this.jtf(), !0
    }
    OnEnd() {
        this.sEl && (this.vtn.RemoveOnEntityOverlapCallback(this.H_n), this.$_n()), this.lEl && this.fEl(), this.Vtf && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Etn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeMode, this.kXt)), this.S3f = void 0, this.vVf = void 0;
        var t = ModelManager_1.ModelManager.PhantomInteractModel;
        return t && this.ZRg && t.RemoveVisionDisplayTargetPoint(this.Entity.Id), !(this.ZRg = void 0)
    }
    Q_n() {
        for (var [, t] of this.vtn.GetEntitiesInRangeLocal()) {
            if (this.k_n.ExcludeEntities?.length && 0 < this.k_n.ExcludeEntities?.length)
                if (0 <= this.k_n.ExcludeEntities?.indexOf(t.Entity.GetComponent(0).GetPbDataId())) continue;
            this.j_n(t.Entity) && this.F_n.push(t.Entity)
        }
        this.vtn.AddOnEntityOverlapCallback(this.H_n), this.X_n(), this.sEl = !0
    }
    j_n(t) {
        var t = t.GetComponent(50);
        return !!t && !!(t = t.AiController?.AiAlert) && !!t.AiAlertConfig
    }
    pEl() {
        this.EIe && this.EIe.Valid && ("SceneItemPatrol" === this.aEl.AiConfig.Type && this.vEl(), this.lEl = !0)
    }
    vEl() {
        this.hEl = this.EIe.PbSceneAiEnabled, this.mEl = this.EIe.PbPatrolInfoPb?.AI_ ?? -1, this.dEl = ConfigManager_1.ConfigManager.TimeOfDayConfig.GetRate(), this._El = this.aEl.AiConfig.PatrolType.Type;
        var t = this.aEl.AiConfig.PatrolType.Spline;
        this.cEl = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t, this.EIe.GetPbDataId()), this.uEl = ModelManager_1.ModelManager.GameSplineModel.GetSplineActorBySplineId(t), this.MEl()
    }
    jtf() {
        if (EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Etn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeMode, this.kXt), this.Vtf = !0, this.Ntf?.IsBornInTargetPoint) {
            var t = this.EIe?.GetBaseInfo();
            if (t) {
                if (void 0 !== t.EntityAttachPointList)
                    for (const i of t.EntityAttachPointList)
                        if (i.Name === exports.MOVE_TARGET_KEY) {
                            var e = Vector_1.Vector.Create();
                            e.FromConfigVector(i.AttachPoint), e.FromUeVector(this.Hte.ActorTransform.TransformPosition(e.ToUeVector())), this.ZRg = e;
                            break
                        } this.ZRg || ((t = Vector_1.Vector.Create()).FromUeVector(this.Hte.ActorLocation), this.ZRg = t)
            }
        }
    }
    mni() {
        var t, e, i = Global_1.Global.CharacterController;
        i && this.CheckOnVisionDisplayType() && (this.Ntf?.ViewEntityId && this.Ntf.IsNeedInView && (this.S3f?.IsValid() && this.vVf || (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.Ntf.ViewEntityId)) && t.Entity && ((e = t.Entity.GetComponent(214)) ? (e.TryRefreshShowActor(), this.S3f = e.CurLevelPrefabShowActor, this.vVf = e) : (e = t.Entity.GetComponent(3)) && (this.vVf = e, this.S3f = e.Actor))), t = this.vVf ?? this.Hte, e = UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ActorLocation, void 0), i = this.yVf(), (e = e && i) !== this.Htf) && void 0 !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity && (this.Htf = e, this.Zsf())
    }
    yVf() {
        let i = !0;
        if (this.Ntf && !this.Ntf.IsBanOcclusion) {
            let e = this.S3f ?? this.Hte?.CurLevelPrefabShowActor;
            if (e?.IsValid() && (i = e.WasRecentlyRenderedOnScreen(), UE.KuroStaticLibrary.IsObjectClassByName(e, CharacterNameDefines_1.CharacterNameDefines.BP_BASEITEM))) {
                let t = this.Hte;
                (t = this.vVf instanceof SceneItemActorComponent_1.SceneItemActorComponent ? this.vVf : t).RefreshShowActor(), (e = t.CurLevelPrefabShowActor)?.IsValid() && (i = e.WasRecentlyRenderedOnScreen())
            }
        }
        return i
    }
    yzt() {
        if (this.Ntf) {
            let t = !0;
            this.Ntf.Condition && (t = ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(this.Ntf.Condition, this.Hte.Owner, LevelGeneralContextDefine_1.EntityContext.Create(this.Hte.Entity.Id))), this.BSg !== t && (this.BSg = t)
        }
    }
    Zsf() {
        var t, e, i, s, h, n;
        this.Ntf && this.CheckOnVisionDisplayType() && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), e = this.Ntf.IsBornInTargetPoint ? -27677719 : 1740921780, i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(58), (n = this.VisionDisplayIsCanBeInteract()) ? (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(t, e), ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(t, -1221688283), this.hgf && (this.Q1g = this.BXf, s = this.BXf?.GetComponent(217)) && (s.AddTag(e), s.AddTag(-1221688283)), this.LDg(), i?.ShowHighlightExploreSkill(this.hgf ? 6008 : 1007, -1, !1), this.SNf = !0, s = ModelManager_1.ModelManager.PhantomInteractModel, this.ZRg && s.AddVisionDisplayTargetPoint(this.Entity.Id, this.ZRg), (h = this.GetVisionDisplayType()) && s.AddVisionDisplayHighlightExploreType(h)) : !n && this.SNf && (ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, e), ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, -1221688283), this.hgf && (s = this.BXf?.GetComponent(217)) && (s.RemoveTag(e), s.RemoveTag(-1221688283)), i?.HideHighlightExploreSkill(), this.RDg(), this.SNf = !1, h = ModelManager_1.ModelManager.PhantomInteractModel, this.ZRg && h.RemoveVisionDisplayTargetPoint(this.Entity.Id), n = this.GetVisionDisplayType()) && h.RemoveVisionDisplayHighlightExploreType(n))
    }
    LDg() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.xXf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.xXf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.Szo)
    }
    RDg() {
        this.Ntf && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.xXf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.xXf), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.xXf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.xXf), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.Szo)) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.Szo)
    }
    get hgf() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!t && !!(t = t.Entity.CheckGetComponent(242)) && "Motorcycle" === t.VehicleType
    }
    get BXf() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (t) {
            t = t.Entity.CheckGetComponent(242);
            if (t) return t.VehicleEntity
        }
    }
    OnTick(t) {
        this.Y_n(t), this.$tf(t)
    }
    Y_n(e) {
        if (void 0 !== this.k_n && !(this.F_n.length <= 0)) {
            let t = 0;
            if (this.V_n) {
                var i = this.k_n.ExtraAiAlert.MoveAlert;
                if (!i) return;
                t = i * e * TimeUtil_1.TimeUtil.Millisecond
            } else {
                i = this.k_n.ExtraAiAlert.StopAlert;
                if (!i) return;
                t = i * e * TimeUtil_1.TimeUtil.Millisecond
            }
            for (const s of this.F_n) EventSystem_1.EventSystem.EmitWithTarget(s, EventDefine_1.EEventName.SmartObjectAiAlterNotify, t)
        }
    }
    $tf(t) {
        this.mni()
    }
    X_n() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCharFootOnTheGround, this.W_n), EventSystem_1.EventSystem.AddWithTarget(Global_1.Global.BaseCharacter.CharacterActorComponent.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, this.K_n)
    }
    $_n() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCharFootOnTheGround, this.W_n), EventSystem_1.EventSystem.RemoveWithTarget(Global_1.Global.BaseCharacter.CharacterActorComponent.Entity, EventDefine_1.EEventName.CharOnUnifiedMoveStateChanged, this.K_n)
    }
    MEl() {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSwitchMoveControl, this.$Dl), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.AdjustTime, this.gEl)
    }
    fEl() {
        this.lEl && "SceneItemPatrol" === this.aEl.AiConfig.Type && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneInteractionLoadCompleted, this.Rnn), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnSceneItemSwitchMoveControl, this.$Dl), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.AdjustTime, this.gEl))
    }
    CEl(e = !1) {
        if (!e && (this.mEl < 0 || this.mEl >= this.uEl.SplineData.Points.length - 1)) Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "服务器下发的LastPassIndex不合法", ["PbDataId", this.EIe?.GetPbDataId()]);
        else {
            var i = this.uEl.SplineData,
                s = ModelManager_1.ModelManager.TimeOfDayModel.GameTime.Second;
            if (e)
                for (let t = 0; t < i.Points.length; t++) {
                    var h = i.Points[t];
                    if (s < TimeOfDayModel_1.TodDayTime.ConvertFromHourMinute(h.Hours, h.Minutes)) break;
                    this.mEl = t
                }
            var e = TimeOfDayModel_1.TodDayTime.ConvertFromHourMinute(i.Points[this.mEl].Hours, i.Points[this.mEl].Minutes),
                n = TimeOfDayModel_1.TodDayTime.ConvertFromHourMinute(i.Points[this.mEl + 1].Hours, i.Points[this.mEl + 1].Minutes),
                r = (s - e) / (n - e),
                o = ((r < 0 || 1 < r) && Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "服务器下发的LastPassIndex与当前游戏时间不符", ["PbDataId", this.EIe?.GetPbDataId()]), this.cEl.GetDistanceAlongSplineAtSplineInputKey(this.mEl));
            const l = this.cEl.GetDistanceAlongSplineAtSplineInputKey(this.mEl + 1);
            var a = l - o,
                a = (this.cka = a * r + o, (l - o) / (n - e)),
                _ = a * this.dEl / TimeOfDayDefine_1.TOD_RATE_RATIO,
                r = this.cEl.D_GetLocationAtDistanceAlongSpline(this.cka, 1);
            this.Hte.SetActorLocation(r);
            const v = [],
                m = [];
            let t = 0;
            for (; t++ < i.Points.length;) v.push(_), m.push(0);
            TimerSystem_1.TimerSystem.Next(() => {
                var t;
                this.cEl?.IsValid() && !this.EIe?.GetRemoveState() && (t = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(this.cEl), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseOldConfigToSplineMoveParam(this.cEl, v, m, !1, !1, !0, m[0] ?? 0, t), t.StartDis = this.cka, t.EndDis = l, this.Gce.StartSplineMoveAtConstantTimeImplement(t, () => {
                    this.Gce.StopMove(), this.CEl(!0)
                }))
            })
        }
    }
    ModifyAiEnableState(t, e = void 0) {
        (this.hEl = t) ? (e && (this.mEl = e.AI_), this.CEl(!0)) : this.Gce?.IsMoving && this.Gce?.StopMove()
    }
    UpdateLastPassIndex(t) {
        this.mEl = t
    }
    VisionDisplayIsCanBeInteract() {
        return !!this.Ntf && this.Zhn && (this.Htf || !this.Ntf.IsNeedInView)
    }
    VisionDisplayIsCanBeLookFor() {
        return !!this.Ntf && (this.yzt(), this.BSg)
    }
    GetMoveTargetPos() {
        var e = this.EIe?.GetBaseInfo();
        if (void 0 !== this.Hte && e) {
            let t = void 0;
            if (void 0 !== e.EntityAttachPointList)
                for (const i of e.EntityAttachPointList)
                    if (i.Name === exports.MOVE_TARGET_KEY) {
                        t = i;
                        break
                    } return t ? ((e = Vector_1.Vector.Create()).FromConfigVector(t.AttachPoint), e.FromUeVector(this.Hte.ActorTransform.TransformPosition(e.ToUeVector())), e) : this.Hte.ActorLocationProxy
        }
    }
    GetVisionDisplayType() {
        return this.EIe?.GetBaseInfo()?.Category?.VisionDisplayType
    }
    get IsVisionDisplayType() {
        return void 0 !== this.Ntf
    }
    CheckOnVisionDisplayType() {
        var t = this.EIe?.GetEntityOnlineInteractType();
        return !t || LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(t, !1)
    }
};
SmartObjectComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(147)], SmartObjectComponent), exports.SmartObjectComponent = SmartObjectComponent;
//# sourceMappingURL=SmartObjectComponent.js.map