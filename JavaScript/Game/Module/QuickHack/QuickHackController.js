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
        return this.CloseQuickHack(), !0
    }
    static OnChangeMode() {
        return this.CloseQuickHack(), !0
    }
    static OpenQuickHack(e, a, r = !0, t = void 0, i = void 0) {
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
                            o.IsQuickHacking = !0, o.ConditionHelper = new QuickHackSkillConditionHelper_1.QuickHackSkillConditionHelper, o.DeviceConfig = n, o.CombatMessageId = ModelManager_1.ModelManager.CombatMessageModel.GenMessageId(), o.CloseWhenInteractFinish = r, o.OwnerEntityId = a, EventSystem_1.EventSystem.AddWithTarget(c, EventDefine_1.EEventName.RemoveEntity, this.GQp), o.OnCloseQuickHack = i;
                            r = n.DurationLimit, r = (0 < r && (o.DurationLimitTotalTime = r, o.DurationLimitRemainTime = r), o.MarkManager || (o.MarkManager = new QuickHackMarkManager_1.QuickHackMarkManager), GameplayTagUtils_1.GameplayTagUtils.IsValidTag(t) && (o.InteractFinishGameplayEventTag = t), e.Init(n.RamResourceParam, e => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackCurrentRamChange, e)
                            }, e => {
                                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackMaxRamChange, e)
                            }), o.RamManager = e, l.Init(n.TargetSelectMaxDistance), o.TargetSelector = l, QuickHackUitl_1.QuickHackUtil.CreateTimeScaleManager(n.TimeScaleMode));
                            if (r?.BeginTimeScale(n, a), o.TimeScaleManager = r, !n.RefreshSkillListByTarget) {
                                var _ = [];
                                for (const g of n.SkillIds) {
                                    var s = this.yrp(g);
                                    s && (s.RegisterSkillCanUseListener(), _.push(s))
                                }
                                0 < _.length && (o.CurrentSkillList = _, o.CurrentSelectSkill = _[0])
                            }
                            t = [];
                            t.push(new QuickHackGameplayCueHighlightManager_1.QuickHackGameplayCueHighlightManager), t.push(new QuickHackTagHighlightManager_1.QuickHackTagHighlightManager), t.push(new QuickHackSceneItemHighlightManager_1.QuickHackSceneItemHighlightManager);
                            for (const v of o.HighlightManagerList = t) v.Init(n);
                            e = this.Srp(n), l = (UiManager_1.UiManager.OpenView(e, void 0, this.NGC), this.o3p(), ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())), r = l?.GetComponent(215), t = r?.TagContainer;
                            if (t && (t.UpdateExactTag(1, -1092371289, 1), t.UpdateExactTag(1, 483118073, 1)), n.FirstPersonCamera) {
                                r?.AddTag(-1184742849);
                                var M, k = new Map;
                                o.EntityIdToDisableActorHandleMap = k;
                                for (const f of ModelManager_1.ModelManager.SceneTeamModel.GetTeamEntities(!0)) f.Valid && (M = f.Entity.GetComponent(1)) && (M = M.DisableActor("OpenQuickHack"), k.set(f.Id, M))
                            }
                            e = new Protocol_1.Aki.Protocol.s0p;
                            e.oHn = n.Id, e.tAs = MathUtils_1.MathUtils.NumberToLong(c.CreatureDataId), CombatMessage_1.CombatNet.Send(28560, l, e, void 0, o.CombatMessageId)
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解Owner无效", ["EntityId", a]), i?.()
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解目标选择类型未知", ["type", n.TargetSelectType]), i?.()
                } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解Ram资源类型未知", ["type", n.RamResourceType]), i?.()
            } else i?.()
        }
    }
    static CloseQuickHack() {
        var e = ModelManager_1.ModelManager.QuickHackModel;
        if (e.IsQuickHacking) {
            var a = e.DeviceConfig;
            if (a) {
                var r = e.OwnerEntityId,
                    r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r),
                    r = (r && EventSystem_1.EventSystem.HasWithTarget(r, EventDefine_1.EEventName.RemoveEntity, this.GQp) && EventSystem_1.EventSystem.RemoveWithTarget(r, EventDefine_1.EEventName.RemoveEntity, this.GQp), this.Srp(a)),
                    r = (UiManager_1.UiManager.IsViewOpen(r) && UiManager_1.UiManager.CloseView(r), ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(ModelManager_1.ModelManager.CreatureModel.GetPlayerId())),
                    t = r?.GetComponent(215),
                    i = t?.TagContainer;
                if (i && (i.UpdateExactTag(1, -1092371289, -1), i.UpdateExactTag(1, 483118073, -1)), a.FirstPersonCamera) {
                    t?.RemoveTag(-1184742849);
                    i = e.EntityIdToDisableActorHandleMap;
                    if (i)
                        for (var [o, n] of i) {
                            o = ModelManager_1.ModelManager.CreatureModel.GetEntityById(o);
                            o?.Valid && o.Entity.GetComponent(1)?.EnableActor(n)
                        }
                }
                e.TimeScaleManager?.EndTimeScale();
                t = e.CombatMessageId, i = new Protocol_1.Aki.Protocol.aap;
                i._ap = a.Id, i.uap = e.UsedSkillIdList ?? [], i.a0p = t ? MathUtils_1.MathUtils.BigIntToLong(t) : 0, CombatMessage_1.CombatNet.Send(26327, r, i), e.OnCloseQuickHack?.(), e.ClearQuickHack(), this.o3p(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackClose)
            } else Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解结束异常")
        }
    }
    static UpdateLockTarget(e) {
        var a, r, t = ModelManager_1.ModelManager.QuickHackModel;
        t.IsInteractFinish || (r = t.TargetSelector) && (this.f6C.Start(), e = r.UpdateTargetInfo(e), a = r.GetLockTargetInfo(), r = r.GetOnScreenTargetInfo(), this.m3C(a.Targets, r.Targets), e && (t.DeviceConfig?.RefreshSkillListByTarget && this.d3C(a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackTargetChange)), this.f6C.Stop())
    }
    static yrp(e) {
        let a = ModelManager_1.ModelManager.QuickHackModel.SkillInstanceMap,
            r = (a || (a = new Map, ModelManager_1.ModelManager.QuickHackModel.SkillInstanceMap = a), a.get(e));
        var t;
        return r || (t = QuickHackSkillById_1.configQuickHackSkillById.GetConfig(e)) && ((r = new QuickHackSkillInstance_1.QuickHackSkillInstance).Init(t), a.set(e, r)), r
    }
    static d3C(e) {
        var a = e?.HackType,
            r = ModelManager_1.ModelManager.QuickHackModel;
        let t = r.CurrentSkillList;
        t ? t.length = 0 : (t = [], r.CurrentSkillList = t);
        var i, o, n = new Set,
            l = r.DeviceConfig?.SkillIds;
        if (l)
            for (const k of l) n.has(k) || !(i = this.yrp(k)) || 2 !== (o = i.GetConfig().TargetType) && o !== a || (t.push(i), n.add(k));
        if (1 === a)
            for (const g of e.Targets) {
                var c, _ = g.Entity.GetComponent(366)?.GetSkillIdList();
                if (_)
                    for (const v of _) n.has(v) || (c = this.yrp(v)) && (t.push(c), n.add(v))
            }
        l = r.CurrentSelectSkill;
        if (l && t.includes(l) || (r.CurrentSelectSkill = t[0]), r.SkillInstanceMap)
            for (var [s, M] of r.SkillInstanceMap) n.has(s) ? M.RegisterSkillCanUseListener() : M.UnRegisterSkillCanUseListener();
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackAllSkillChange)
    }
    static m3C(e, a) {
        var r = ModelManager_1.ModelManager.QuickHackModel.HighlightManagerList;
        if (r)
            for (const t of r) t.RefreshTargetsHighlight(e, a)
    }
    static SelectNextSkill(e, r) {
        var t = ModelManager_1.ModelManager.QuickHackModel;
        if (!t.IsInteractFinish) {
            var i = t.CurrentSkillList;
            if (i && !(i.length <= 0)) {
                let a = -1;
                t = t.CurrentSelectSkill;
                if ((a = t ? i.indexOf(t) : a) < 0) {
                    t = i[a = 0];
                    if (!r || t.GetSkillCanUseInfo().IsSuccess) return void this.SelectSkill(t)
                }
                var o = e ? 1 : -1,
                    n = i.length;
                if (r)
                    for (let e = 1; e < n; e++) {
                        var l = i[((a += o) + n) % n];
                        if (l.GetSkillCanUseInfo().IsSuccess) {
                            this.SelectSkill(l);
                            break
                        }
                    } else t = (a + o + n) % n, this.SelectSkill(i[t])
            }
        }
    }
    static SelectSkill(e) {
        var a = ModelManager_1.ModelManager.QuickHackModel;
        a.IsInteractFinish || (e ? e.GetConfig().Id !== a.CurrentSelectSkill?.GetConfig().Id && (a.CurrentSelectSkill = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackSelectSkillChange)) : a.CurrentSelectSkill && (a.CurrentSelectSkill = void 0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackSelectSkillChange)))
    }
    static CheckRamEnoughUseAnySkill() {
        var e = ModelManager_1.ModelManager.QuickHackModel,
            a = e.RamManager;
        if (a) {
            var r = a.GetCurrentRam();
            if (!(r <= 0)) {
                a = e.CurrentSkillList;
                if (!a || a.length <= 0) return !0;
                for (const t of a)
                    if (0 < t.GetUsageCount() && r >= t.GetConfig().RamCost) return !0
            }
        }
        return !1
    }
    static CheckAnySkillCanUse() {
        var e = ModelManager_1.ModelManager.QuickHackModel.CurrentSkillList;
        if (e && !(e.length <= 0))
            for (const a of e)
                if (a.GetSkillCanUseInfo().IsSuccess) return !0;
        return !1
    }
    static UseCurrentSkill() {
        var e = ModelManager_1.ModelManager.QuickHackModel;
        if (e.IsInteractFinish) return !1;
        var a = e.CurrentSelectSkill;
        if (!a) return !1;
        if (!a.GetSkillCanUseInfo().IsSuccess) return !1;
        var r, t = a.GetConfig(),
            i = (e.RamManager.ChangeRam(-t.RamCost), a.ReduceUsageCount(), e.OwnerEntityId),
            o = e.CombatMessageId,
            n = t.SelfBuffIds,
            n = (0 < n.length && this.m6C(i, n, o), t.TargetType),
            l = t.TargetBuffIds,
            c = e.TargetSelector.GetLockTargetInfo().Targets,
            _ = (0 < l.length && (2 === n ? this.m6C(i, l, o) : 0 === n && this.HGC(i, a, l, c, o)), t.Icon),
            s = t.Duration,
            M = e.MarkManager,
            k = t.Id;
        for (const g of c) g.Valid && (r = g.Entity.GetComponent(366)) && (r.StartHack(k), r = r.GetUploadTime(), M.StartMark(g, r, s, _));
        return void 0 === e.UsedSkillIdList && (e.UsedSkillIdList = []), this.hvp(t.ExtraEffectList), e.UsedSkillIdList.push(t.Id), !0
    }
    static m6C(e, a, r) {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        if (e?.Valid) {
            var t = e.Entity.GetComponent(225);
            if (t) {
                var i = e.CreatureDataId;
                for (const o of a) t.AddBuff(o, {
                    InstigatorId: i,
                    PreMessageId: r,
                    Reason: "QuickHack ApplyBuffToSelf"
                })
            }
        }
    }
    static HGC(e, a, r, t, i) {
        e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e);
        if (e?.Valid) {
            var o = e.CreatureDataId;
            for (const l of t)
                if (l?.Valid && a.CheckTargetEffective(l)) {
                    var n = l.Entity.GetComponent(225);
                    if (n)
                        for (const c of r) n.AddBuff(c, {
                            InstigatorId: o,
                            PreMessageId: i,
                            Reason: "QuickHack ApplyBuffToTargets"
                        })
                }
        }
    }
    static hvp(e) {
        for (const a of e) ModelManager_1.ModelManager.QuickHackModel.TargetSelector?.OnExecuteExtraEffect(a)
    }
    static InteractFinish() {
        var e, a, r = ModelManager_1.ModelManager.QuickHackModel;
        r.IsQuickHacking && !r.IsInteractFinish && (r.CloseWhenInteractFinish ? this.CloseQuickHack() : (r.IsInteractFinish = !0, r.DurationLimitTimer?.Remove(), r.DurationLimitTimer = void 0), e = r.InteractFinishGameplayEventTag) && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityById(r.OwnerEntityId))?.IsInit && !(a = r.Entity).GetComponent(0).GetRemoveState() && a.GetComponent(19)?.SendGameplayEventToActor(e)
    }
    static Srp(e) {
        return 1 === e.UiType ? "BattleQuickHackView" : "CommonQuickHackView"
    }
    static GetClosestOnScreenTarget() {
        var t = ModelManager_1.ModelManager.QuickHackModel.TargetSelector;
        if (t) {
            var i = t.GetLockTargetInfo();
            if (void 0 !== i.HackType) {
                let e = void 0,
                    a = MathCommon_1.MathCommon.BigNumber,
                    r = MathCommon_1.MathCommon.BigNumber;
                var o, n, l = t.GetOnScreenTargetInfo();
                for (const c of i.Targets) c.Valid && (void 0 === (n = l.TargetIdToIndexMap.get(c.Id)) || (o = Math.abs(l.SignedScreenDistSquaredList[n]), n = l.DistSquaredList[n], o > a) || o === a && n > r || (e = c, a = o, r = n));
                return e
            }
        }
    }
    static LookAtNextEnableLockTarget(i) {
        var o = ModelManager_1.ModelManager.QuickHackModel.TargetSelector;
        if (o) {
            let a = void 0,
                r = MathCommon_1.MathCommon.BigNumber,
                t = MathCommon_1.MathCommon.BigNumber;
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
                    _ < 4900 || (s = n.DistSquaredList[e], _ > r) || _ === r && s > t || (a = c, r = _, t = s)
                }
            }
            if (a) {
                let e = void 0;
                var M, o = a.Entity.GetComponent(217),
                    o = (o && (o = o.GetReferenceActor("Center")) && ((M = Vector_1.Vector.Create()).FromUeVector(o.D_K2_GetActorLocation()), e = M), e = e || a.Entity.GetComponent(1).ActorLocationProxy, ModelManager_1.ModelManager.CameraModel.CameraMode);
                3 === o ? ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.SetCameraLookAtPosition(e, .5) : 0 === o && (M = ControllerHolder_1.ControllerHolder.CameraController.FightCamera.LogicComponent).ApplyCameraGuide(e, .5, 0, 0, !0, void 0, void 0, !1, !0, M.CurrentCamera.ArmLength, !0)
            }
        }
    }
    static OpenQuickHackCameraControl(r, e) {
        if (e.CameraConfig && e.Entities) {
            var t = ModelManager_1.ModelManager.QuickHackModel;
            if (t.IsCameraControlling) this.CloseQuickHack(), this.ChangeCameraByPbDataId(r), this.o3p();
            else {
                t.IsCameraControlling = !0, this.CloseQuickHack(), this.o3p();
                var i = [],
                    o = e.Entities,
                    n = o.length;
                let a = -1;
                for (let e = 0; e < n; e++) {
                    var l = o[e];
                    i.push(l), l === r && (a = e)
                }
                a < 0 && (a = 0, i.unshift(r)), t.CurrentCameraControlIndex = a, t.CameraControlPbDataIdList = i;
                e = e.CameraConfig.FovConfig;
                t.CameraControlMinFov = e.Min, t.CameraControlMaxFov = e.Max, t.CameraControlDefaultFov = MathUtils_1.MathUtils.Clamp(e.DefaultValue, e.Min, e.Max), ControllerHolder_1.ControllerHolder.FormationDataController.AddPlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), 325597543), UiManager_1.UiManager.OpenView("QuickHackCameraControlView")
            }
        }
    }
    static CloseQuickHackCameraControl() {
        var e, a, r = ModelManager_1.ModelManager.QuickHackModel;
        r.IsCameraControlling && (ControllerHolder_1.ControllerHolder.FormationDataController.RemovePlayerTag(ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), 325597543), ControllerHolder_1.ControllerHolder.CameraController.FightCamera?.LogicComponent?.RestoreCameraFromAdjust(), a = r.CurrentCameraControlIndex, e = r.CameraControlPbDataIdList, 0 <= a && e && (e = e[a], (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))?.Valid) && a.Entity.GetComponent(1)?.EnableByKey(9), UiManager_1.UiManager.CloseView("QuickHackCameraControlView"), r.ClearCameraControl(), this.o3p(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackCameraControlClose))
    }
    static ChangeCameraByCurrentPbDataId() {
        var e = ModelManager_1.ModelManager.QuickHackModel,
            a = e.CameraControlPbDataIdList;
        !a || a.length <= 0 || (a = a[e.CurrentCameraControlIndex], this.ChangeCameraByPbDataId(a))
    }
    static ChangeNextCamera(e) {
        var a, r = ModelManager_1.ModelManager.QuickHackModel,
            t = r.CameraControlPbDataIdList;
        !t || (a = t.length) <= 1 || (t = t[(r.CurrentCameraControlIndex + (e ? 1 : -1) + a) % a], this.ChangeCameraByPbDataId(t))
    }
    static ChangeCameraByPbDataId(e) {
        var a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
        a?.Valid && (a = a.Entity.GetComponent(366)) && (a = a.GetHackCameraParams()) && this.kFp(e, a)
    }
    static kFp(r, t) {
        if (t.CameraConfig && t.Entities) {
            this.CloseQuickHack();
            var i = ModelManager_1.ModelManager.QuickHackModel;
            let e = 0;
            var o = i.CurrentCameraControlIndex,
                n = i.CameraControlPbDataIdList,
                l = (0 <= o && n && (e = n[o]), i.CameraControlDeviceId = t.DeviceId, []),
                c = t.Entities,
                _ = c.length;
            let a = -1;
            for (let e = 0; e < _; e++) {
                var s = c[e];
                l.push(s), s === r && (a = e)
            }
            a < 0 && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("QuickHack", 48, "骇入相机时，触发实体不在相机列表内"), a = 0, l.unshift(r)), i.CurrentCameraControlIndex = a, i.CameraControlPbDataIdList = l;
            n = t.CameraConfig, o = n.FovConfig;
            i.CameraControlMinFov = o.Min, i.CameraControlMaxFov = o.Max, i.CameraControlDefaultFov = MathUtils_1.MathUtils.Clamp(o.DefaultValue, o.Min, o.Max), this.kap(e, r, n), e !== r && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackCameraControlChange, r)
        }
    }
    static OpenQuickHackByCameraControl(e) {
        var a, r = ModelManager_1.ModelManager.QuickHackModel.CameraControlDeviceId;
        0 !== r && (a = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && this.OpenQuickHack(r, a.Id, !0, void 0, e)
    }
    static UpdateCameraControlFov(e) {
        var a;
        3 === ModelManager_1.ModelManager.CameraModel.CameraMode && (a = ModelManager_1.ModelManager.QuickHackModel, ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.SetCameraFov(e, a.CameraControlMinFov, a.CameraControlMaxFov))
    }
    static kap(e, a, r) {
        var t, i, o, n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(a);
        n?.Valid && (i = n.Entity.GetComponent(1)) && (t = Vector_1.Vector.Create(i.ActorLocationProxy), i = Rotator_1.Rotator.Create(i.ActorRotationProxy), o = r.RelativePos, t.X += o.X ?? 0, t.Y += o.Y ?? 0, t.Z += o.Z ?? 0, o = new SceneCameraDisplayComponent_1.SceneFixInputData, r = r.RotateConfig, o.Set(r.PitchLimitMin, r.PitchLimitMax, r.YawLimitMin, r.YawLimitMax, r.PitchRotateSpeed, r.YawRotateSpeed), ControllerHolder_1.ControllerHolder.CameraController.SceneCamera.PlayerComponent.EnterFixSceneSubCamera(t, i, ModelManager_1.ModelManager.QuickHackModel.CameraControlDefaultFov, 0, 0, 1, void 0, 0, 0, 0, 0, !1, void 0, !0, o), 0 < e && e !== a && (r = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e))?.Valid && r.Entity.GetComponent(1)?.EnableByKey(9), n.Valid) && n.Entity.GetComponent(1)?.DisableByKey(9)
    }
    static o3p() {
        var e = ModelManager_1.ModelManager.QuickHackModel;
        e.IsCameraControlling || e.IsQuickHacking ? ModelManager_1.ModelManager.BattleUiModel.ChildViewData.HideBattleView(13, QuickHackDefine_1.battleViewExcludeChildren) : ModelManager_1.ModelManager.BattleUiModel.ChildViewData.ShowBattleView(13)
    }
}
exports.QuickHackController = QuickHackController, (_a = QuickHackController).f6C = Stats_1.Stat.Create("QuickHackUpdateTarget"), QuickHackController.GQp = (e, a) => {
    EventSystem_1.EventSystem.RemoveWithTarget(a, EventDefine_1.EEventName.RemoveEntity, _a.GQp), _a.InteractFinish(), _a.CloseQuickHack()
}, QuickHackController.NGC = (e, a) => {
    e ? (e = ModelManager_1.ModelManager.QuickHackModel).DeviceConfig && 0 < e.DurationLimitTotalTime && (e.DurationLimitStartTime = Time_1.Time.PlayerTime, e.DurationLimitTimer = TimerSystem_1.GameplayTimerSystem.Forever(_a.jGC, 100)) : (Log_1.Log.CheckError() && Log_1.Log.Error("QuickHack", 48, "快速破解界面打开失败"), _a.CloseQuickHack())
}, QuickHackController.jGC = () => {
    var e = ModelManager_1.ModelManager.QuickHackModel,
        a = Time_1.Time.PlayerTime - e.DurationLimitStartTime;
    e.DurationLimitRemainTime = e.DurationLimitTotalTime - a, e.DurationLimitRemainTime <= 0 && (e.DurationLimitRemainTime = 0, e.DurationLimitTimer?.Remove(), e.DurationLimitTimer = void 0, _a.InteractFinish()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnQuickHackDurationLimitChange, e.DurationLimitRemainTime, e.DurationLimitTotalTime)
};
//# sourceMappingURL=QuickHackController.js.map