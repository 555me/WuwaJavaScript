"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Time_1 = require("../../../Core/Common/Time"),
    QuickHackDeviceById_1 = require("../../../Core/Define/ConfigQuery/QuickHackDeviceById"),
    QuickHackSkillById_1 = require("../../../Core/Define/ConfigQuery/QuickHackSkillById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    SceneCameraDisplayComponent_1 = require("../../Camera/SceneCameraDisplayComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    EffectContext_1 = require("../../Effect/EffectContext/EffectContext"),
    EffectSystem_1 = require("../../Effect/EffectSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    CombatMessage_1 = require("../CombatMessage/CombatMessage"),
    QuickHackSkillConditionHelper_1 = require("./Condition/QuickHackSkillConditionHelper"),
    QuickHackGameplayCueHighlightManager_1 = require("./Highlight/QuickHackGameplayCueHighlightManager"),
    QuickHackSceneItemHighlightManager_1 = require("./Highlight/QuickHackSceneItemHighlightManager"),
    QuickHackTagHighlightManager_1 = require("./Highlight/QuickHackTagHighlightManager"),
    QuickHackMarkManager_1 = require("./Mark/QuickHackMarkManager"),
    QuickHackDefine_1 = require("./QuickHackDefine"),
    QuickHackSkillInstance_1 = require("./QuickHackSkillInstance"),
    QuickHackUitl_1 = require("./QuickHackUitl");
class QuickHackController extends ControllerBase_1.ControllerBase {
    static OnLeaveLevel() {
        return this.ja0("LeaveLevel"), !0
    }
    static OnChangeMode() {
        return this.ja0("ChangeMode"), !0
    }
    static OpenQuickHack(e, a, t = !0, r = void 0, i = void 0) {
        var o = ModelManager_1.ModelManager.QuickHackModel;
        if (o.IsQuickHacking) Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuickHack", 48, "快速破解重复开启"), i?.();
        else {
            var n = QuickHackDeviceById_1.configQuickHackDeviceById.GetConfig(e);
            if (n) {
                e = QuickHackUitl_1.QuickHackUtil.CreateRamManager(n.RamResourceType);
                if (e) {
                    var l = QuickHackUitl_1.QuickHackUtil.CreateTargetSelector(n.TargetSelectType);
                    if (l) {
                        var c = ModelManager_1.ModelManager.CreatureModel.GetEntityById(a);
                        if (c?.Valid) {
                            o.IsQuickHacking = !0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                                    .TeleportStart, this.bpr), EventSystem_1.EventSystem.Add(EventDefine_1
                                    .EEventName.PlotNetworkStart, this.ddu), EventSystem_1.EventSystem
                                .AddWithTarget(c, EventDefine_1.EEventName.RemoveEntity, this.Zo0),
                                EventSystem_1.EventSystem.AddWithTarget(c.Entity, EventDefine_1.EEventName
                                    .CharOnRoleDeadTargetSelf, this.$a0), o.ConditionHelper =
                                new QuickHackSkillConditionHelper_1.QuickHackSkillConditionHelper, o
                                .DeviceConfig = n, o.CombatMessageId = ModelManager_1.ModelManager
                                .CombatMessageModel.GenMessageId(), o.CloseWhenInteractFinish = t, o
                                .OwnerEntityId = a, o.OnCloseQuickHack = i;
                            t = n.DurationLimit, t = (0 < t && (o.DurationLimitTotalTime = t, o
                                    .DurationLimitRemainTime = t), o.MarkManager || (o.MarkManager =
                                    new QuickHackMarkManager_1.QuickHackMarkManager), GameplayTagUtils_1
                                .GameplayTagUtils.IsValidTag(r) && (o.InteractFinishGameplayEventTag = r), e
                                .Init(n.RamResourceParam, e => {
                                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                        .OnQuickHackCurrentRamChange, e)
                                }, e => {
                                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                                        .OnQuickHackMaxRamChange, e)
                                }), o.RamManager = e, l.Init(n.TargetSelectMaxDistance, n
                                    .TargetScreenRadius), o.TargetSelector = l, QuickHackUitl_1
                                .QuickHackUtil.CreateTimeScaleManager(n.TimeScaleMode));
                            if (t?.BeginTimeScale(n, a), o.TimeScaleManager = t, !n.RefreshSkillListByTarget) {
                                var _ = [];
                                for (const f of n.SkillIds) {
                                    var s = this.yrp(f);
                                    s && (s.RegisterSkillCanUseListener(), _.push(s))
                                }
                                0 < _.length && (o.CurrentSkillList = _, this.SelectSkill(_[0], !1))
                            }
                            r = [];
                            r.push(new QuickHackGameplayCueHighlightManager_1
                                .QuickHackGameplayCueHighlightManager), r.push(
                                new QuickHackTagHighlightManager_1.QuickHackTagHighlightManager), r.push(
                                new QuickHackSceneItemHighlightManager_1.QuickHackSceneItemHighlightManager);
                            for (const v of o.HighlightManagerList = r) v.Init(n);
                            e = this.Srp(n), l = (UiManager_1.UiManager.OpenView(e, void 0, this.NGC), this
                                    .q9p(), ControllerHolder_1.ControllerHolder.FormationDataController
                                    .GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())),
                                t = l?.GetComponent(216), r = t?.TagContainer;
                            if (r && (r.UpdateExactTag(1, -1092371289, 1), r.UpdateExactTag(1, 483118073, 1), r
                                    .UpdateExactTag(1, -689911122, 1)), n.FirstPersonCamera) {
                                t?.AddTag(-1184742849), r?.UpdateExactTag(1, -1999132258, 1);
                                var k, M = new Map;
                                o.EntityIdToDisableActorHandleMap = M;
                                for (const g of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0))
                                    g.Valid && (k = g.Entity.GetComponent(1)) && (k = k.DisableActor(
                                        "OpenQuickHack"), M.set(g.Id, k))
                            }
                            o.PostProcessEffectHandle = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1
                                .GlobalData.World, void 0, QuickHackDefine_1
                                .QUICK_HACK_POST_PROCESS_EFFECT_PATH, "QuickHack.OpenQuickHack",
                                new EffectContext_1.EffectContext(a));
                            e = new Protocol_1.Aki.Protocol.Xvp;
                            e.oHn = n.Id, e.tAs = MathUtils_1.MathUtils.NumberToLong(c.CreatureDataId),
                                CombatMessage_1.CombatNet.Send(28560, l, e, void 0, o.CombatMessageId)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解Owner无效", [
                            "EntityId", a
                        ]), i?.()
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解目标选择类型未知", ["type", n
                        .TargetSelectType
                    ]), i?.()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解Ram资源类型未知", ["type", n
                    .RamResourceType
                ]), i?.()
            } else i?.()
        }
    }
    static CloseQuickHack() {
        var e = ModelManager_1.ModelManager.QuickHackModel;
        if (e.IsQuickHacking) {
            var a = e.DeviceConfig;
            if (a) {
                var t = e.OwnerEntityId,
                    t = (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportStart, this.bpr),
                        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.ddu),
                        ModelManager_1.ModelManager.CreatureModel.GetEntityById(t)),
                    t = (t && (EventSystem_1.EventSystem.RemoveWithTarget(t, EventDefine_1.EEventName
                            .RemoveEntity, this.Zo0), t = t.Entity) && EventSystem_1.EventSystem
                        .RemoveWithTarget(t, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf, this.$a0), this
                        .Srp(a)),
                    t = (UiManager_1.UiManager.IsViewOpen(t) && UiManager_1.UiManager.CloseView(t),
                        ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(
                            ModelManager_1.ModelManager.CreatureModel.GetPlayerId())),
                    r = t?.GetComponent(216),
                    i = r?.TagContainer;
                if (i && (i.UpdateExactTag(1, -1092371289, -1), i.UpdateExactTag(1, 483118073, -1), i
                        .UpdateExactTag(1, -689911122, -1)), a.FirstPersonCamera) {
                    r?.RemoveTag(-1184742849), i?.UpdateExactTag(1, -1999132258, -1);
                    r = e.EntityIdToDisableActorHandleMap;
                    if (r)
                        for (var [o, n] of r) {
                            o = ModelManager_1.ModelManager.CreatureModel.GetEntityById(o);
                            o?.Valid && o.Entity.GetComponent(1)
                                ?.EnableActor(n)
                        }
                }
                e.TimeScaleManager?.EndTimeScale();
                i = e.CombatMessageId, r = new Protocol_1.Aki.Protocol.aap;
                r._ap = a.Id, r.uap = e.UsedSkillIdList ?? [], r.Yvp = i ? MathUtils_1.MathUtils.BigIntToLong(
                    i) : 0, CombatMessage_1.CombatNet.Send(26327, t, r), e.PostProcessEffectHandle &&
                    EffectSystem_1.EffectSystem.IsValid(e.PostProcessEffectHandle) && EffectSystem_1
                    .EffectSystem.StopEffectById(e.PostProcessEffectHandle, "QuickHack.CloseQuickHack", !1), e
                    .OnCloseQuickHack?.(), e.ClearQuickHack(), this.q9p(), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.OnQuickHackClose)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解结束异常")
        }
    }
    static UpdateLockTarget(e) {
        var a, t, r = ModelManager_1.ModelManager.QuickHackModel;
        r.IsInteractFinish || (t = r.TargetSelector) && (this.f6C.Start(), e = t.UpdateTargetInfo(e), a = t
            .GetLockTargetInfo(), t = t.GetOnScreenTargetInfo(), this.m3C(a.Targets, t.Targets), e && (r
                .DeviceConfig?.RefreshSkillListByTarget && this.d3C(a), EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnQuickHackTargetChange)), this.f6C.Stop())
    }
    static yrp(e) {
        let a = ModelManager_1.ModelManager.QuickHackModel.SkillInstanceMap,
            t = (a || (a = new Map, ModelManager_1.ModelManager.QuickHackModel.SkillInstanceMap = a), a.get(e));
        var r;
        return t || (r = QuickHackSkillById_1.configQuickHackSkillById.GetConfig(e)) && ((t =
                new QuickHackSkillInstance_1.QuickHackSkillInstance)
            .Init(r), a.set(e, t)), t
    }
    static d3C(e) {
        var a = e?.HackType,
            t = ModelManager_1.ModelManager.QuickHackModel;
        let r = t.CurrentSkillList;
        r ? r.length = 0 : (r = [], t.CurrentSkillList = r);
        var i, o, n = new Set,
            l = t.DeviceConfig?.SkillIds;
        if (l)
            for (const M of l) n.has(M) || !(i = this.yrp(M)) || 2 !== (o = i.GetConfig()
                .TargetType) && o !== a || (r.push(i), n.add(M));
        if (1 === a)
            for (const f of e.Targets) {
                var c, _ = f.Entity.GetComponent(370)
                    ?.GetSkillIdList();
                if (_)
                    for (const v of _) n.has(v) || (c = this.yrp(v)) && (r.push(c), n.add(v))
            }
        l = t.CurrentSelectSkill;
        if (l && r.includes(l) || this.SelectSkill(r[0], !1), t.SkillInstanceMap)
            for (var [s, k] of t.SkillInstanceMap) n.has(s) ? k.RegisterSkillCanUseListener() : k
                .UnRegisterSkillCanUseListener();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackAllSkillChange)
    }
    static m3C(e, a) {
        var t = ModelManager_1.ModelManager.QuickHackModel.HighlightManagerList;
        if (t)
            for (const r of t) r.RefreshTargetsHighlight(e, a)
    }
    static SelectNextSkill(e, t) {
        var r = ModelManager_1.ModelManager.QuickHackModel;
        if (!r.IsInteractFinish) {
            var i = r.CurrentSkillList;
            if (i && !(i.length <= 0)) {
                let a = -1;
                r = r.CurrentSelectSkill;
                if ((a = r ? i.indexOf(r) : a) < 0) {
                    r = i[a = 0];
                    if (!t || r.GetSkillCanUseInfo()
                        .IsSuccess) return void this.SelectSkill(r)
                }
                var o = e ? 1 : -1,
                    n = i.length;
                if (t)
                    for (let e = 1; e < n; e++) {
                        var l = i[((a += o) + n) % n];
                        if (l.GetSkillCanUseInfo()
                            .IsSuccess) {
                            this.SelectSkill(l);
                            break
                        }
                    } else r = (a + o + n) % n, this.SelectSkill(i[r])
            }
        }
    }
    static SelectSkill(e, a = !0) {
        var t = ModelManager_1.ModelManager.QuickHackModel;
        t.IsInteractFinish || e && e.GetConfig()
            .Id === t.CurrentSelectSkill?.GetConfig()
            .Id || void 0 === e && void 0 === t.CurrentSelectSkill || (t.CurrentSelectSkill
                ?.UnRegisterOnCheckSkillCanUse(this.Lc0), (t.CurrentSelectSkill = e)
                ?.RegisterOnCheckSkillCanUse(this.Lc0), this.Lc0(), a && EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.OnQuickHackSelectSkillChange))
    }
    static CheckRamEnoughUseAnySkill() {
        var e = ModelManager_1.ModelManager.QuickHackModel,
            a = e.RamManager;
        if (a) {
            var t = a.GetCurrentRam();
            if (!(t <= 0)) {
                a = e.CurrentSkillList;
                if (!a || a.length <= 0) return !0;
                for (const r of a)
                    if (0 !== r.GetUsageCount() && t >= r.GetConfig()
                        .RamCost) return !0
            }
        }
        return !1
    }
    static CheckAnySkillCanUse() {
        var e = ModelManager_1.ModelManager.QuickHackModel.CurrentSkillList;
        if (e && !(e.length <= 0))
            for (const a of e)
                if (a.GetSkillCanUseInfo()
                    .IsSuccess) return !0;
        return !1
    }
    static UseCurrentSkill() {
        var a = ModelManager_1.ModelManager.QuickHackModel;
        if (a.IsInteractFinish) return !1;
        var t = a.CurrentSelectSkill;
        if (!t) return !1;
        if (!t.GetSkillCanUseInfo()
            .IsSuccess) return !1;
        var e = a.OwnerEntityId,
            r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        if (!r?.Valid) return !1;
        var i = t.GetConfig(),
            o = r.Entity.GetComponent(226),
            n = a.CombatMessageId,
            l = i.SelfBuffIds;
        if (0 < l.length && o) {
            var c = r.CreatureDataId;
            for (const d of l) o.AddBuff(d, {
                InstigatorId: c,
                PreMessageId: n,
                Reason: "QuickHack ApplyBuffToSelf"
            })
        }
        var _ = i.Id,
            l = i.TargetType,
            s = a.TargetSelector.GetLockTargetInfo()
            .Targets;
        if (1 === l) {
            var k = i.Icon,
                M = i.Duration,
                f = a.MarkManager,
                v = a.DeviceConfig.SkillEffectiveTargetSize;
            let e = 0;
            for (const C of s)
                if (C.Valid) {
                    var g = C.Entity.GetComponent(370);
                    if (g && t.CheckTargetExtraConditions(C)) {
                        this.Uu0(C.Id, _), g.StartHack(_);
                        g = g.GetUploadTime();
                        if (f.StartMark(C, g, M, k), e++, 0 < v && e >= v) break
                    }
                }
        } else if (0 === l) this._D0(r, t, s, n);
        else if (2 === l) {
            s = i.TargetBuffIds;
            if (0 < s.length && o && t.CheckTargetExtraConditions(r)) {
                this.Uu0(e, _);
                var u = r.CreatureDataId;
                for (const h of s) o.AddBuff(h, {
                    InstigatorId: u,
                    PreMessageId: n,
                    Reason: "QuickHack ApplyBuffToOwner"
                })
            }
        }
        return this.zyp(i.ExtraEffectList), void 0 === a.UsedSkillIdList && (a.UsedSkillIdList = []), a
            .UsedSkillIdList.push(i.Id), a.RamManager.ChangeRam(-i.RamCost), t.ReduceUsageCount(), !0
    }
    static _D0(a, t, r, i) {
        var o = t.GetConfig(),
            n = o.TargetBuffIds;
        if (!(n.length <= 0) && a.Valid) {
            var l = ModelManager_1.ModelManager.QuickHackModel,
                c = l.MarkManager,
                _ = o.Id,
                s = o.Icon,
                k = o.Duration,
                M = a.CreatureDataId,
                o = l.DeviceConfig,
                f = o.OpenMonsterHackMark,
                v = o.SkillEffectiveTargetSize;
            let e = 0;
            for (const u of r)
                if (u?.Valid && t.CheckTargetExtraConditions(u)) {
                    var g = u.Entity.GetComponent(226);
                    if (g) {
                        this.Uu0(u.Id, _);
                        for (const d of n) g.AddBuff(d, {
                            InstigatorId: M,
                            PreMessageId: i,
                            Reason: "QuickHack ApplyBuffToTargets"
                        });
                        if (f && c.StartMark(u, QuickHackDefine_1.QUICK_HACK_MONSTER_MARK_UPLOAD_TIME, k, s),
                            e++, 0 < v && e >= v) break
                    }
                }
        }
    }
    static Uu0(e, a) {
        let t = ModelManager_1.ModelManager.QuickHackModel.TargetBeenUsedSkillRecordMap,
            r = (t || (t = new Map, ModelManager_1.ModelManager.QuickHackModel.TargetBeenUsedSkillRecordMap =
                t), t.get(e));
        r || (r = new Set, t.set(e, r)), r.add(a)
    }
    static zyp(e) {
        for (const a of e) ModelManager_1.ModelManager.QuickHackModel.TargetSelector?.OnExecuteExtraEffect(a)
    }
    static InteractFinish() {
        const e = ModelManager_1.ModelManager.QuickHackModel;
        var a, t, r;
        e.IsQuickHacking && !e.IsInteractFinish && (e.CloseWhenInteractFinish ? this.CloseQuickHack() : (e
                .IsInteractFinish = !0, e.DurationLimitTimer?.Remove(), e.DurationLimitTimer = void 0, e
                .InteractFinishTimer?.Remove(), e.InteractFinishTimer = TimerSystem_1.GameplayTimerSystem
                .Delay(() => {
                    this.CloseQuickHack(), e.InteractFinishTimer = void 0
                }, 5e3)), a = e.InteractFinishGameplayEventTag) && (t = ModelManager_1.ModelManager
                .CreatureModel.GetEntityById(e.OwnerEntityId))
            ?.IsInit && !(r = t.Entity)
            .GetComponent(0)
            .GetRemoveState() && r.GetComponent(19)
            ?.SendGameplayEventToActor(a)
    }
    static Srp(e) {
        return 1 === e.UiType ? "BattleQuickHackView" : "CommonQuickHackView"
    }
    static GetClosestOnScreenTarget() {
        var r = ModelManager_1.ModelManager.QuickHackModel.TargetSelector;
        if (r) {
            var i = r.GetLockTargetInfo();
            if (void 0 !== i.HackType) {
                let e = void 0,
                    a = MathCommon_1.MathCommon.BigNumber,
                    t = MathCommon_1.MathCommon.BigNumber;
                var o, n, l = r.GetOnScreenTargetInfo();
                for (const c of i.Targets) c.Valid && (void 0 === (n = l.TargetIdToIndexMap.get(c.Id)) || (o =
                        Math.abs(l.SignedScreenDistSquaredList[n]), n = l.DistSquaredList[n], o > a) ||
                    o === a && n > t || (e = c, a = o, t = n));
                return e
            }
        }
    }
    static LookAtNextEnableLockTarget(i) {
        var o = ModelManager_1.ModelManager.QuickHackModel.TargetSelector;
        if (o) {
            let a = void 0,
                t = MathCommon_1.MathCommon.BigNumber,
                r = MathCommon_1.MathCommon.BigNumber;
            var n = o.GetOnScreenTargetInfo(),
                l = n.Targets.length;
            for (let e = 0; e < l; e++) {
                var c = n.Targets[e];
                if (c.Valid) {
                    var _ = n.SignedScreenDistSquaredList[e];
                    if (i) {
                        if (0 < _) continue
                    } else if (_ < 0) continue;
                    var s, _ = Math.abs(_);
                    _ < 4900 || (s = n.DistSquaredList[e], _ > t) || _ === t && s > r || (a = c, t = _, r = s)
                }
            }
            if (a) {
                let e = void 0;
                var k, o = a.Entity.GetComponent(218),
                    o = (o && (o = o.GetReferenceActor("Center")) && ((k = Vector_1.Vector.Create())
                            .FromUeVector(o.D_K2_GetActorLocation()), e = k), e = e || a.Entity.GetComponent(1)
                        .ActorLocationProxy, ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode);
                3 === o ? ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                    .PlayerComponent.SetCameraLookAtPosition(e, .5) : 0 === o && (k = ControllerHolder_1
                        .ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent)
                    .ApplyCameraGuide(e, .5, 0, 0, !0, void 0, void 0, !1, !0, k.CurrentCamera.ArmLength, !0)
            } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                QuickHackDefine_1.QUICK_HACK_NO_TARGET_TEXT)
        }
    }
    static OpenQuickHackCameraControl(t, e) {
        if (e.CameraConfig && e.Entities) {
            var r = ModelManager_1.ModelManager.QuickHackModel;
            if (r.IsCameraControlling) this.CloseQuickHack(), this.ChangeCameraByPbDataId(t), this.q9p();
            else {
                r.IsCameraControlling = !0, this.CloseQuickHack(), this.q9p();
                var i = [],
                    o = e.Entities,
                    n = o.length;
                let a = -1;
                for (let e = 0; e < n; e++) {
                    var l = o[e];
                    i.push(l), l === t && (a = e)
                }
                a < 0 && (a = 0, i.unshift(t)), r.CurrentCameraControlIndex = a, r.CameraControlPbDataIdList =
                i;
                e = e.CameraConfig.FovConfig;
                r.CameraControlMinFov = e.Min, r.CameraControlMaxFov = e.Max, r.CameraControlDefaultFov =
                    MathUtils_1.MathUtils.Clamp(e.DefaultValue, e.Min, e.Max);
                r = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1
                        .ModelManager.CreatureModel.GetPlayerId())
                    ?.GetComponent(216);
                r && (r.AddTag(325597543), r.TagContainer?.UpdateExactTag(1, -689911122, 1)), UiManager_1
                    .UiManager.OpenView("QuickHackCameraControlView")
            }
        }
    }
    static CloseQuickHackCameraControl() {
        var e, a, t = ModelManager_1.ModelManager.QuickHackModel;
        t.IsCameraControlling && ((a = ControllerHolder_1.ControllerHolder.FormationDataController
                .GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())
                ?.GetComponent(216)) && (a.RemoveTag(325597543), a.TagContainer?.UpdateExactTag(1, -
                689911122, -1)), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera
            ?.LogicComponent?.RestoreCameraFromAdjust(void 0, void 0, !1), a = t.CurrentCameraControlIndex,
            e = t.CameraControlPbDataIdList, 0 <= a && e && (e = e[a], (a = ModelManager_1.ModelManager
                    .CreatureModel.GetEntityByPbDataId(e))
                ?.Valid) && a.Entity.GetComponent(1)
            ?.EnableByKey(9), UiManager_1.UiManager.CloseView("QuickHackCameraControlView"), t
            .ClearCameraControl(), this.q9p(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnQuickHackCameraControlClose))
    }
    static ChangeCameraByCurrentPbDataId() {
        var e = ModelManager_1.ModelManager.QuickHackModel,
            a = e.CameraControlPbDataIdList;
        !a || a.length <= 0 || (a = a[e.CurrentCameraControlIndex], this.ChangeCameraByPbDataId(a))
    }
    static ChangeNextCamera(e) {
        var a, t = ModelManager_1.ModelManager.QuickHackModel,
            r = t.CameraControlPbDataIdList;
        !r || (a = r.length) <= 1 || (r = r[(t.CurrentCameraControlIndex + (e ? 1 : -1) + a) % a], this
            .ChangeCameraByPbDataId(r))
    }
    static ChangeCameraByPbDataId(e) {
        var a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        a?.Valid && (a = a.Entity.GetComponent(370)) && (a = a.GetHackCameraParams()) && this.b6p(e, a)
    }
    static b6p(t, r) {
        if (r.CameraConfig && r.Entities) {
            this.CloseQuickHack();
            var i = ModelManager_1.ModelManager.QuickHackModel;
            let e = 0;
            var o = i.CurrentCameraControlIndex,
                n = i.CameraControlPbDataIdList,
                l = (0 <= o && n && (e = n[o]), i.CameraControlDeviceId = r.DeviceId, []),
                c = r.Entities,
                _ = c.length;
            let a = -1;
            for (let e = 0; e < _; e++) {
                var s = c[e];
                l.push(s), s === t && (a = e)
            }
            a < 0 && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuickHack", 48, "骇入相机时，触发实体不在相机列表内"), a = 0, l
                .unshift(t)), i.CurrentCameraControlIndex = a, i.CameraControlPbDataIdList = l;
            n = r.CameraConfig, o = (i.CameraControlAutoOpenQuickHack = n.AutoOpenSystem ?? !1, n.FovConfig);
            i.CameraControlMinFov = o.Min, i.CameraControlMaxFov = o.Max, i.CameraControlDefaultFov =
                MathUtils_1.MathUtils.Clamp(o.DefaultValue, o.Min, o.Max), this.kap(e, t, n), e !== t &&
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackCameraControlChange, t)
        }
    }
    static OpenQuickHackByCameraControl(e) {
        var a, t = ModelManager_1.ModelManager.QuickHackModel,
            r = t.CameraControlDeviceId;
        0 !== r && (a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)
            ?.Valid && (t.CameraControlAutoOpenQuickHack = !1, this.OpenQuickHack(r, a.Id, !0, void 0, e))
    }
    static UpdateCameraControlFov(e) {
        var a;
        3 === ModelManager_1.ModelManager.CameraModel.MainModel.CameraMode && (a = ModelManager_1.ModelManager
            .QuickHackModel, ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
            .PlayerComponent.SetCameraFov(e, a.CameraControlMinFov, a.CameraControlMaxFov))
    }
    static kap(e, a, t) {
        var r, i, o, n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a);
        n?.Valid && (i = n.Entity.GetComponent(1)) && (r = Vector_1.Vector.Create(i.ActorLocationProxy), i =
                Rotator_1.Rotator.Create(i.ActorRotationProxy), o = t.RelativePos, r.X += o.X ?? 0, r.Y += o
                .Y ?? 0, r.Z += o.Z ?? 0, o = t.RotateConfig, (t = ModelManager_1.ModelManager.QuickHackModel)
                .CameraControlDefaultPitch = i.Pitch, t.CameraControlDefaultYaw = i.Yaw, t
                .CameraControlPitchMin = o.PitchLimitMin, t.CameraControlPitchMax = o.PitchLimitMax, t
                .CameraControlYawMin = o.YawLimitMin, t.CameraControlYawMax = o.YawLimitMax, (t =
                    new SceneCameraDisplayComponent_1.SceneFixInputData)
                .Set(o.PitchLimitMin, o.PitchLimitMax, o.YawLimitMin, o.YawLimitMax, o.PitchRotateSpeed, o
                    .YawRotateSpeed), ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                .PlayerComponent.EnterFixSceneSubCamera(r, i, ModelManager_1.ModelManager.QuickHackModel
                    .CameraControlDefaultFov, 0, 0, 1, void 0, 0, 0, 0, 0, !1, void 0, !0, t), 0 < e && e !==
                a && (o = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))
                ?.Valid && o.Entity.GetComponent(1)
                ?.EnableByKey(9), n.Valid) && n.Entity.GetComponent(1)
            ?.DisableByKey(9)
    }
    static q9p() {
        var e = ModelManager_1.ModelManager.QuickHackModel;
        e.IsCameraControlling || e.IsQuickHacking ? ModelManager_1.ModelManager.BattleUiModel.ChildViewData
            .HideBattleView(13, QuickHackDefine_1.battleViewExcludeChildren) : ModelManager_1.ModelManager
            .BattleUiModel.ChildViewData.ShowBattleView(13)
    }
    static ja0(e) {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("QuickHack", 48, "关闭所有快速破解", ["reason", e]), this
            .InteractFinish(), this.CloseQuickHack(), this.CloseQuickHackCameraControl()
    }
}
exports.QuickHackController = QuickHackController, (_a = QuickHackController)
    .f6C = Stats_1.Stat.Create("QuickHackUpdateTarget"), QuickHackController.Lc0 = () => {
        var e, a = ModelManager_1.ModelManager.QuickHackModel.TargetSelector;
        a && (e = a.GetLockTargetInfo(), a = a.GetOnScreenTargetInfo(), _a.m3C(e.Targets, a.Targets))
    }, QuickHackController.NGC = (e, a) => {
        e ? (e = ModelManager_1.ModelManager.QuickHackModel)
            .DeviceConfig && 0 < e.DurationLimitTotalTime && (e.DurationLimitStartTime = Time_1.Time.PlayerTime, e
                .DurationLimitTimer = TimerSystem_1.GameplayTimerSystem.Forever(_a.jGC, 100)) : (Log_1.Log
            .CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解界面打开失败"), _a.CloseQuickHack())
    }, QuickHackController.jGC = () => {
        var e = ModelManager_1.ModelManager.QuickHackModel,
            a = Time_1.Time.PlayerTime - e.DurationLimitStartTime;
        e.DurationLimitRemainTime = e.DurationLimitTotalTime - a, e.DurationLimitRemainTime <= 0 && (e
            .DurationLimitRemainTime = 0, e.DurationLimitTimer?.Remove(), e.DurationLimitTimer = void 0, _a
            .InteractFinish()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnQuickHackDurationLimitChange, e.DurationLimitRemainTime, e.DurationLimitTotalTime)
    }, QuickHackController.Zo0 = (e, a) => {
        _a.ja0("RemoveEntity")
    }, QuickHackController.$a0 = () => {
        _a.ja0("OwnerDead")
    }, QuickHackController.bpr = () => {
        _a.ja0("TeleportStart")
    }, QuickHackController.ddu = e => {
        "LevelA" !== e.PlotLevel && "LevelB" !== e.PlotLevel && "LevelC" !== e.PlotLevel || _a.ja0("PlotNetworkStart")
    };
//# sourceMappingURL=QuickHackController.js.map
