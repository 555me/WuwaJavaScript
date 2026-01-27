"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var n, h = arguments.length,
        r = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var o = t.length - 1; 0 <= o; o--)(n = t[o]) && (r = (h < 3 ? n(r) : 3 < h ? n(e, i, r) : n(e, i)) || r);
    return 3 < h && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SmartObjectComponent = void 0;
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
    SceneItemSplineMoveTaskUtils_1 = require("../../../../LevelGamePlay/SplineMoveTask/SceneItemSplineMoveTaskUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    TimeOfDayDefine_1 = require("../../../../Module/TimeOfDay/TimeOfDayDefine"),
    TimeOfDayModel_1 = require("../../../../Module/TimeOfDay/TimeOfDayModel"),
    CharacterNameDefines_1 = require("../../../Character/Common/CharacterNameDefines"),
    CharacterUnifiedStateTypes_1 = require("../../../Character/Common/Component/Abilities/CharacterUnifiedStateTypes"),
    SceneItemActorComponent_1 = require("../../SceneItemActorComponent"),
    SceneItemMoveComponent_1 = require("./SceneItemMoveComponent"),
    MOVE_TARGET_KEY = "VisionDisplayTarget";
let SmartObjectComponent = class SmartObjectComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.EIe = void 0, this.Hte = void 0, this.vtn = void 0, this.Gce = void 0, this.k_n = void 0, this.F_n = [], this.V_n = !1, this.sEl = !1, this.aEl = void 0, this.lEl = !1, this.hEl = !1, this._El = void 0, this.uEl = void 0, this.cEl = void 0, this.mEl = -1, this.cka = -1, this.dEl = -1, this.rZm = void 0, this.oZm = !1, this.Zhn = !1, this.nZm = !1, this.ABf = !1, this.bkf = void 0, this.uqf = void 0, this.H_n = (t, e) => {
            var i, e = e.Entity;
            0 <= this.k_n.ExcludeEntities?.indexOf(e.GetComponent(0).GetPbDataId()) || this.j_n(e) && (i = this.F_n.indexOf(e), t ? i < 0 && this.F_n.push(e) : 0 <= i && this.F_n.splice(i, 1))
        }, this.Etn = t => {
            this.Zhn !== t && (this.Zhn = t, this.Uof())
        }, this.kXt = () => {
            this.nZm = !1, this.dtg()
        }, this.bVf = () => {
            var t, e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(56);
            e?.HideHighlightExploreSkill(), e?.ShowHighlightExploreSkill(this.F_f ? 6008 : 1007, -1, !0, "关卡.新版声骸显像.技能高亮"), this.rZm && (e = this.rZm.IsBornInTargetPoint ? -27677719 : 1740921780, t = this.RVf?.GetComponent(215) ?? this.ZKf?.GetComponent(215)) && (this.F_f ? (t.AddTag(e), t.AddTag(-1221688283), this.ZKf = this.RVf) : (t.RemoveTag(e), t.RemoveTag(-1221688283), this.ZKf = void 0))
        }, this.Szo = () => {
            var t, e;
            this.F_f && this.RVf && this.rZm && (t = this.RVf.GetComponent(215)) && (e = this.rZm.IsBornInTargetPoint ? -27677719 : 1740921780, 6008 === ModelManager_1.ModelManager.RouletteModel.CurrentExploreSkillId ? t.HasTag(e) || (t.AddTag(e), t.AddTag(-1221688283)) : (t.RemoveTag(e), t.RemoveTag(-1221688283)))
        }, this.ZKf = void 0, this.W_n = () => {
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
        return this.EIe = this.Entity.GetComponent(0), this.Hte = this.Entity.GetComponent(212), this.vtn = this.Entity.GetComponent(89), this.Gce = this.Entity.GetComponent(137), this.Hte && (t = (this.Hte.CreatureData?.GetPbEntityInitData())?.ComponentsData) && (this.k_n = (0, IComponent_1.getComponent)(t, "AiAlertNotifyComponent"), this.k_n && this.Q_n(), this.aEl = (0, IComponent_1.getComponent)(t, "SceneItemAiComponent"), this.aEl && this.pEl(), this.rZm = (0, IComponent_1.getComponent)(t, "VisionDisplayComponent"), this.rZm) && this.sZm(), !0
    }
    OnEnd() {
        return this.sEl && (this.vtn.RemoveOnEntityOverlapCallback(this.H_n), this.$_n()), this.lEl && this.fEl(), this.oZm && (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Etn), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ChangeMode, this.kXt)), this.bkf = void 0, !(this.uqf = void 0)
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
        var t = t.GetComponent(48);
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
    sZm() {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Etn), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ChangeMode, this.kXt), this.oZm = !0
    }
    mni() {
        var t, e, i = Global_1.Global.CharacterController;
        i && this.CheckOnVisionDisplayType() && (this.rZm?.ViewEntityId && this.rZm.IsNeedInView && (this.bkf?.IsValid() && this.uqf || (t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.rZm.ViewEntityId)) && t.Entity && ((e = t.Entity.GetComponent(212)) ? (e.TryRefreshShowActor(), this.bkf = e.CurLevelPrefabShowActor, this.uqf = e) : (e = t.Entity.GetComponent(3)) && (this.uqf = e, this.bkf = e.Actor))), t = this.uqf ?? this.Hte, e = UE.GameplayStatics.D_ProjectWorldToScreen(i, t.ActorLocation, void 0), i = this.cqf(), (e = e && i) !== this.nZm) && void 0 !== ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity && (this.nZm = e, this.Uof())
    }
    cqf() {
        let i = !0;
        if (this.rZm && !this.rZm.IsBanOcclusion) {
            let e = this.bkf ?? this.Hte?.CurLevelPrefabShowActor;
            if (e?.IsValid() && (i = e.WasRecentlyRenderedOnScreen(), UE.KuroStaticLibrary.IsObjectClassByName(e, CharacterNameDefines_1.CharacterNameDefines.BP_BASEITEM))) {
                let t = this.Hte;
                (t = this.uqf instanceof SceneItemActorComponent_1.SceneItemActorComponent ? this.uqf : t).RefreshShowActor(), (e = t.CurLevelPrefabShowActor)?.IsValid() && (i = e.WasRecentlyRenderedOnScreen())
            }
        }
        return i
    }
    Uof() {
        var t, e, i, s, n;
        this.rZm && this.CheckOnVisionDisplayType() && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), e = this.rZm.IsBornInTargetPoint ? -27677719 : 1740921780, i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(56), (s = this.VisionDisplayIsCanBeInteract()) ? (ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(t, e), this.F_f && (this.ZKf = this.RVf, n = this.RVf?.GetComponent(215)) && (n.AddTag(e), n.AddTag(-1221688283)), this.mtg(), i?.ShowHighlightExploreSkill(this.F_f ? 6008 : 1007, -1, !0, "关卡.新版声骸显像.技能高亮"), this.ABf = !0) : !s && this.ABf && (ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(t, e), this.F_f && (n = this.RVf?.GetComponent(215)) && (n.RemoveTag(e), n.RemoveTag(-1221688283)), i?.HideHighlightExploreSkill(), this.dtg(), this.ABf = !1))
    }
    mtg() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.bVf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.bVf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.Szo)
    }
    dtg() {
        this.rZm && (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.bVf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.bVf), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.bVf) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.bVf), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.Szo)) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeSelectedExploreId, this.Szo)
    }
    get F_f() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!t && !!(t = t.Entity.CheckGetComponent(242)) && "Motorcycle" === t.VehicleType
    }
    get RVf() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (t) {
            t = t.Entity.CheckGetComponent(242);
            if (t) return t.VehicleEntity
        }
    }
    OnTick(t) {
        this.Y_n(t), this.aZm(t)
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
    aZm(t) {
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
                    var n = i.Points[t];
                    if (s < TimeOfDayModel_1.TodDayTime.ConvertFromHourMinute(n.Hours, n.Minutes)) break;
                    this.mEl = t
                }
            var e = TimeOfDayModel_1.TodDayTime.ConvertFromHourMinute(i.Points[this.mEl].Hours, i.Points[this.mEl].Minutes),
                h = TimeOfDayModel_1.TodDayTime.ConvertFromHourMinute(i.Points[this.mEl + 1].Hours, i.Points[this.mEl + 1].Minutes),
                r = (s - e) / (h - e),
                o = ((r < 0 || 1 < r) && Log_1.Log.CheckError() && Log_1.Log.Error("Entity", 31, "服务器下发的LastPassIndex与当前游戏时间不符", ["PbDataId", this.EIe?.GetPbDataId()]), this.cEl.GetDistanceAlongSplineAtSplineInputKey(this.mEl));
            const v = this.cEl.GetDistanceAlongSplineAtSplineInputKey(this.mEl + 1);
            var a = v - o,
                a = (this.cka = a * r + o, (v - o) / (h - e)),
                _ = a * this.dEl / TimeOfDayDefine_1.TOD_RATE_RATIO,
                r = this.cEl.D_GetLocationAtDistanceAlongSpline(this.cka, 1);
            this.Hte.SetActorLocation(r);
            const l = [],
                m = [];
            let t = 0;
            for (; t++ < i.Points.length;) l.push(_), m.push(0);
            TimerSystem_1.TimerSystem.Next(() => {
                var t;
                this.cEl?.IsValid() && !this.EIe?.GetRemoveState() && (t = new SceneItemMoveComponent_1.SceneItemSplineMoveAtConstantTimeParam(this.cEl), SceneItemSplineMoveTaskUtils_1.SceneItemSplineMoveTaskUtils.ParseOldConfigToSplineMoveParam(this.cEl, l, m, !1, !1, !0, m[0] ?? 0, t), t.StartDis = this.cka, t.EndDis = v, this.Gce.StartSplineMoveAtConstantTimeImplement(t, () => {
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
        return !!this.rZm && this.Zhn && (this.nZm || !this.rZm.IsNeedInView)
    }
    GetMoveTargetPos() {
        var e = this.EIe?.GetBaseInfo();
        if (void 0 !== this.Hte && e) {
            let t = void 0;
            if (void 0 !== e.EntityAttachPointList)
                for (const i of e.EntityAttachPointList)
                    if (i.Name === MOVE_TARGET_KEY) {
                        t = i;
                        break
                    } return t ? ((e = Vector_1.Vector.Create()).FromConfigVector(t.AttachPoint), e.FromUeVector(this.Hte.ActorTransform.TransformPosition(e.ToUeVector())), e) : this.Hte.ActorLocationProxy
        }
    }
    GetVisionDisplayType() {
        return this.EIe?.GetBaseInfo()?.Category?.VisionDisplayType
    }
    get IsVisionDisplayType() {
        return void 0 !== this.rZm
    }
    CheckOnVisionDisplayType() {
        var t = this.EIe?.GetEntityOnlineInteractType();
        return !t || LevelGamePlayController_1.LevelGamePlayController.MultiplayerLimitTypeCheck(t, !1)
    }
};
SmartObjectComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(145)], SmartObjectComponent), exports.SmartObjectComponent = SmartObjectComponent;
//# sourceMappingURL=SmartObjectComponent.js.map