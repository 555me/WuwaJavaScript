"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TimeController = void 0;
const UE = require("ue"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FormationAttributeController_1 = require("../../Module/Abilities/FormationAttributeController"),
    SkillCdController_1 = require("../../Module/Battle/SkillCdController"),
    BulletUtil_1 = require("../../NewWorld/Bullet/BulletUtil"),
    CombatLog_1 = require("../../Utils/CombatLog"),
    TIME_STOP_DISTANCE = 2e4,
    ABSOLUTE_TIME_STOP_TARGET_LOCK = "ANS AbsoluteTimeStop Other",
    ABSOLUTE_TIME_STOP_SELF_LOCK = "ANS AbsoluteTimeStop Self",
    ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK = "ANS AbsoluteTimeStop Other Scale";
class TimeController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.CharBornFinished, this.NYs), !0
    }
    static OnTick(e) {}
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.CharBornFinished, this.NYs), void 0 !== this.FBe && (
                TimerSystem_1.TimerSystem.Remove(this.FBe), this.FBe = void 0), !0
    }
    static $gp(e) {
        return e <= 0 ? 0 : MathUtils_1.MathUtils.Clamp(e, 0, 1)
    }
    static Wgp(e) {
        let t = 1,
            i = !1;
        for (const r of e) {
            if (i = !0, r.TimeScale <= 0) return 0;
            t = Math.min(t, r.TimeScale)
        }
        return i ? t : 1
    }
    static AddLock(e, t, i = 0) {
        return this.Qhh.has(e) ? (CombatLog_1.CombatLog.Error("Skill", e, "同一实体重复添加时停，将不被处理"), !1) : (this.Qhh
            .set(e, {
                StopMove: t,
                TimeScale: this.$gp(i)
            }), EntitySystem_1.EntitySystem.Get(e)
            ?.GetComponent(136)
            ?.AddNormalizeTimeScaleLock(ABSOLUTE_TIME_STOP_SELF_LOCK), this.Khh(), !0)
    }
    static RemoveLock(e) {
        return !!this.Qhh.delete(e) && (EntitySystem_1.EntitySystem.Get(e)
            ?.GetComponent(136)
            ?.RemoveNormalizeTimeScaleLock(ABSOLUTE_TIME_STOP_SELF_LOCK), this.Khh(), !0)
    }
    static Khh() {
        ModelManager_1.ModelManager.GameModeModel?.IsMulti && this.Qhh.clear();
        var e = new Array;
        for (const _ of this.Qhh.keys()) {
            var t = EntitySystem_1.EntitySystem.Get(_);
            t && t?.Valid || e.push(_)
        }
        for (const l of e) this.Qhh.delete(l);
        var i = 0 < this.Qhh.size,
            r = this.Kgp(),
            o = this.Wgp(this.Qhh.values());
        this.$hh === i && !i && this.Qgp === r && this.Xgp === o || (this.$hh = i, this.Qgp = r, this.Xgp = o,
            this.$hh ? this.Xhh(r, o) : this.Yhh())
    }
    static Kgp() {
        let e = !0;
        for (const t of this.Qhh.values())
            if (!t.StopMove) {
                e = !1;
                break
            } return e
    }
    static Xhh(e, t) {
        var i = [];
        ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(TIME_STOP_DISTANCE, 496, i, !0, !0);
        for (const r of i)
            if (r.IsInit)
                if (this.Qhh.has(r.Id)) this.zhh(r);
                else {
                    {
                        let e = r,
                            t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(e.Entity?.GetComponent(0)
                                ?.GetSummonerId() ?? -1),
                            i = !1;
                        for (; t && t !== e;) {
                            if (this.Qhh.has(t.Id)) {
                                i = !0;
                                break
                            }
                            e = t, t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.Entity
                                ?.GetComponent(0)
                                ?.GetSummonerId() ?? -1)
                        }
                        if (i) {
                            this.zhh(r);
                            continue
                        }
                    }
                    this.Jhh(r, e, t)
                }
    }
    static Yhh() {
        for (const e of [...this.Zll]) e.Valid && this.zhh(e)
    }
    static Jhh(e, t, i) {
        this.Zll.add(e);
        var r = e.Entity?.GetComponent(136),
            o = e.Entity?.GetComponent(50);
        r?.RemoveForceTimeScale(ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK), r?.RemovePauseLock(
            ABSOLUTE_TIME_STOP_TARGET_LOCK), o?.RemovePauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), this.zgp(e
            .Id), i <= 0 ? (r?.AddPauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), t && o?.AddPauseLock(
            ABSOLUTE_TIME_STOP_TARGET_LOCK), BulletUtil_1.BulletUtil.FrozenCharacterBullet(e.Id)) : (r
            ?.AddForceTimeScale(i, ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK, !1, 9), BulletUtil_1.BulletUtil
            .UnFrozenCharacterBullet(e.Id), t = this.Jgp(e.Id), BulletUtil_1.BulletUtil
            .SetCharacterBulletTimeScale(e.Id, i, t))
    }
    static zhh(e) {
        this.Zll.delete(e);
        var t = e.Entity?.GetComponent(136);
        t?.RemoveForceTimeScale(ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK), t?.RemovePauseLock(
                ABSOLUTE_TIME_STOP_TARGET_LOCK), (e.Entity?.GetComponent(50))
            ?.RemovePauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), BulletUtil_1.BulletUtil.UnFrozenCharacterBullet(e
                .Id), this.zgp(e.Id)
    }
    static Jgp(e) {
        let t = this.Zgp.get(e);
        return t || (t = new Map, this.Zgp.set(e, t)), t
    }
    static zgp(e) {
        var t = this.Zgp.get(e);
        t && (BulletUtil_1.BulletUtil.RemoveCharacterBulletTimeScale(e, t), this.Zgp.delete(e))
    }
    static AddTimeStopRequestLock(e, t = 0) {
        return this.efp.has(e) ? (CombatLog_1.CombatLog.Error("Skill", e, "同一实体重复添加副本时停请求，将不被处理"), !1) : (this
            .efp.set(e, {
                StopMove: !1,
                TimeScale: this.$gp(t)
            }), this.tfp(), !0)
    }
    static RemoveTimeStopRequestLock(e) {
        return !!this.efp.delete(e) && (this.tfp(), !0)
    }
    static tfp() {
        var e = this.Wgp(this.efp.values());
        0 === this.efp.size ? this.$Xf() : 1 !== this.efp.size && this.ifp === e || this.jXf(e)
    }
    static jXf(e) {
        this.ifp = e;
        var t = ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation,
            i = MathUtils_1.MathUtils.Clamp(e, 0, 1),
            t = e <= 0 ? 0 : t * i;
        Time_1.Time.SetFlowTimeDilation(t);
        for (const r of ModelManager_1.ModelManager.CreatureModel?.GetAllEntities() ?? []) r.IsInit && ((r
                .Entity?.GetComponent(188))
            ?.AddPauseLock("ANS AbsoluteTimeStop", e), this.WXf.add(r));
        FormationAttributeController_1.FormationAttributeController.AddPauseLock("ANS AbsoluteTimeStop", e),
            SkillCdController_1.SkillCdController.Pause(0, e <= 0)
    }
    static $Xf() {
        this.ifp = 1, Time_1.Time.SetFlowTimeDilation(ModelManager_1.ModelManager.CharacterModel
            .InverseSelfCenteredTimeDilation);
        for (const e of this.WXf)(e.Entity?.GetComponent(188))
            ?.RemovePauseLock("ANS AbsoluteTimeStop");
        this.WXf.clear(), FormationAttributeController_1.FormationAttributeController.RemovePauseLock(
            "ANS AbsoluteTimeStop"), SkillCdController_1.SkillCdController.Pause(0, !1)
    }
}
exports.TimeController = TimeController, (_a = TimeController)
    .vP_ = 0, TimeController.VBe = 0, TimeController.FBe = void 0, TimeController.nye = () => {
        _a.FBe || (_a.FBe = TimerSystem_1.TimerSystem.Forever(_a.TimeCheckRequest, 3e3))
    }, TimeController.TimeCheck = (e, t, i, r, o) => {
        var _ = _a.vP_,
            l = _a.VBe;
        _a.vP_ = o - Time_1.Time.FlowTime, _a.VBe = Number(i) - Time_1.Time.WorldTime, Time_1.Time.SyncTime(t, r, _a
            .vP_, _a.VBe), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncTime, t, r, _a
            .vP_, _a.VBe), (3e3 < _a.VBe - l || 3e3 < _a.vP_ - _) && Log_1.Log.CheckWarn() && Log_1.Log.Warn(
            "Battle", 35, "对时通知", ["clientTime", e], ["serverTime", t], ["serverStopTime", i], [
                "PredictedServerCombatTimeOffset", _a.vP_
            ], ["PredictedServerStopTimeOffset", _a.VBe])
    }, TimeController.TimeCheckNotify = e => {
        var t = MathUtils_1.MathUtils.LongToNumber(e.D6n),
            i = MathUtils_1.MathUtils.LongToNumber(e.pGs),
            r = MathUtils_1.MathUtils.LongToNumber(e.SGs),
            o = MathUtils_1.MathUtils.LongToNumber(e.QL_),
            e = MathUtils_1.MathUtils.LongToNumber(e.MGs);
        _a.TimeCheck(t, i, r, o, e)
    }, TimeController.TimeCheckRequest = () => {
        var e;
        Net_1.Net.IsServerConnected() && ((e = Protocol_1.Aki.Protocol.WCs.create())
            .D6n = Time_1.Time.WorldTime, Info_1.Info.IsBuildDevelopmentOrDebug ? e.A6n = Time_1.Time.TimeDilation *
            UE.GameplayStatics.GetGlobalTimeDilation(GlobalData_1.GlobalData.World) : e.A6n = Time_1.Time
            .TimeDilation, e.U6n = Time_1.Time.FlowTimeDilation, Net_1.Net.Call(21575, e, e => {
                var t, i, r, o;
                e && (t = MathUtils_1.MathUtils.LongToNumber(e.D6n), i = MathUtils_1.MathUtils.LongToNumber(e
                        .pGs), r = MathUtils_1.MathUtils.LongToNumber(e.SGs), o = MathUtils_1.MathUtils
                    .LongToNumber(e.QL_), e = MathUtils_1.MathUtils.LongToNumber(e.MGs), _a.TimeCheck(t, i,
                        r, o, e))
            }))
    }, TimeController.Qhh = new Map, TimeController.Zll = new Set, TimeController.Zgp = new Map, TimeController.$hh = !
    1, TimeController.Qgp = !0, TimeController.Xgp = 0, TimeController.NYs = e => {
        _a.$hh && (e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e))
            ?.Valid && _a.Jhh(e, _a.Qgp, _a.Xgp)
    }, TimeController.WXf = new Set, TimeController.efp = new Map, TimeController.ifp = 1;
//# sourceMappingURL=TimeController.js.map
