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
    TIME_STOP_DISTANCE = 2e4;
class TimeController extends ControllerBase_1.ControllerBase {
    static OnInit() {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharBornFinished, this.NYs), !0
    }
    static OnTick(e) {}
    static OnClear() {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone, this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharBornFinished, this.NYs), void 0 !== this.FBe && (TimerSystem_1.TimerSystem.Remove(this.FBe), this.FBe = void 0), this.Qhh.clear(), !0
    }
    static AddLock(e, t) {
        return this.Qhh.has(e) ? (CombatLog_1.CombatLog.Error("Skill", e, "同一实体重复添加时停，将不被处理"), !1) : (this.Qhh.set(e, {
            StopMove: t
        }), EntitySystem_1.EntitySystem.Get(e)?.GetComponent(133)?.AddDelayLock("ANS AbsoluteTimeStop Role"), this.Khh(), !0)
    }
    static RemoveLock(e) {
        return !!this.Qhh.delete(e) && (EntitySystem_1.EntitySystem.Get(e)?.GetComponent(133)?.RemoveDelayLock("ANS AbsoluteTimeStop Role"), this.Khh(), !0)
    }
    static Khh() {
        ModelManager_1.ModelManager.GameModeModel?.IsMulti && this.Qhh.clear();
        var e = new Array;
        for (const i of this.Qhh.keys()) {
            var t = EntitySystem_1.EntitySystem.Get(i);
            t && t?.Valid || e.push(i)
        }
        for (const o of e) this.Qhh.delete(o);
        var r = 0 < this.Qhh.size;
        this.$hh === r && !r || (this.$hh = r, this.$hh ? this.Xhh() : this.Yhh())
    }
    static Xhh() {
        let e = !0;
        for (const r of this.Qhh.values())
            if (!r.StopMove) {
                e = !1;
                break
            } var t = [];
        ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(TIME_STOP_DISTANCE, 248, t, !0, !0);
        for (const i of t)
            if (i.IsInit)
                if (this.Qhh.has(i.Id)) this.zhh(i);
                else {
                    {
                        let e = i,
                            t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(e.Entity?.GetComponent(0)?.GetSummonerId() ?? -1),
                            r = !1;
                        for (; t && t !== e;) {
                            if (this.Qhh.has(t.Id)) {
                                r = !0;
                                break
                            }
                            e = t, t = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.Entity?.GetComponent(0)?.GetSummonerId() ?? -1)
                        }
                        if (r) {
                            this.zhh(i);
                            continue
                        }
                    }
                    this.Jhh(i, e)
                }
    }
    static Yhh() {
        for (const e of [...this.Zll]) e.Valid && this.zhh(e)
    }
    static Jhh(e, t) {
        this.Zll.add(e);
        (e.Entity?.GetComponent(133))?.AddPauseLock("ANS AbsoluteTimeStop monster");
        var r = e.Entity?.GetComponent(48);
        t ? r?.AddPauseLock("ANS AbsoluteTimeStop monster") : r?.RemovePauseLock("ANS AbsoluteTimeStop monster"), BulletUtil_1.BulletUtil.FrozenCharacterBullet(e.Id)
    }
    static zhh(e) {
        this.Zll.delete(e), (e.Entity?.GetComponent(133))?.RemovePauseLock("ANS AbsoluteTimeStop monster"), (e.Entity?.GetComponent(48))?.RemovePauseLock("ANS AbsoluteTimeStop monster"), BulletUtil_1.BulletUtil.UnFrozenCharacterBullet(e.Id)
    }
    static AddTimeStopRequestLock(e) {
        return this.HXf.has(e) ? (CombatLog_1.CombatLog.Error("Skill", e, "同一实体重复添加副本时停请求，将不被处理"), !1) : (this.HXf.add(e), 1 === this.HXf.size && this.jXf(), !0)
    }
    static RemoveTimeStopRequestLock(e) {
        return !!this.HXf.delete(e) && (0 === this.HXf.size && this.$Xf(), !0)
    }
    static jXf() {
        Time_1.Time.SetFlowTimeDilation(0);
        for (const e of ModelManager_1.ModelManager.CreatureModel?.GetAllEntities() ?? []) e.IsInit && ((e.Entity?.GetComponent(185))?.AddPauseLock("ANS AbsoluteTimeStop"), this.WXf.add(e));
        FormationAttributeController_1.FormationAttributeController.AddPauseLock("ANS AbsoluteTimeStop"), SkillCdController_1.SkillCdController.Pause(0, !0)
    }
    static $Xf() {
        Time_1.Time.SetFlowTimeDilation(ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation);
        for (const e of this.WXf)(e.Entity?.GetComponent(185))?.RemovePauseLock("ANS AbsoluteTimeStop");
        this.WXf.clear(), FormationAttributeController_1.FormationAttributeController.RemovePauseLock("ANS AbsoluteTimeStop"), SkillCdController_1.SkillCdController.Pause(0, !1)
    }
}
exports.TimeController = TimeController, (_a = TimeController).vP_ = 0, TimeController.VBe = 0, TimeController.FBe = void 0, TimeController.nye = () => {
    _a.FBe || (_a.FBe = TimerSystem_1.TimerSystem.Forever(_a.TimeCheckRequest, 3e3))
}, TimeController.TimeCheck = (e, t, r, i, o) => {
    var l = _a.vP_,
        s = _a.VBe;
    _a.vP_ = o - Time_1.Time.FlowTime, _a.VBe = Number(r) - Time_1.Time.WorldTime, Time_1.Time.SyncTime(t, i, _a.vP_, _a.VBe), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncTime, t, i, _a.vP_, _a.VBe), (3e3 < _a.VBe - s || 3e3 < _a.vP_ - l) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 35, "对时通知", ["clientTime", e], ["serverTime", t], ["serverStopTime", r], ["PredictedServerCombatTimeOffset", _a.vP_], ["PredictedServerStopTimeOffset", _a.VBe])
}, TimeController.TimeCheckNotify = e => {
    var t = MathUtils_1.MathUtils.LongToNumber(e.D6n),
        r = MathUtils_1.MathUtils.LongToNumber(e.pGs),
        i = MathUtils_1.MathUtils.LongToNumber(e.SGs),
        o = MathUtils_1.MathUtils.LongToNumber(e.QL_),
        e = MathUtils_1.MathUtils.LongToNumber(e.MGs);
    _a.TimeCheck(t, r, i, o, e)
}, TimeController.TimeCheckRequest = () => {
    var e;
    Net_1.Net.IsServerConnected() && ((e = Protocol_1.Aki.Protocol.WCs.create()).D6n = Time_1.Time.WorldTime, Info_1.Info.IsBuildDevelopmentOrDebug ? e.A6n = Time_1.Time.TimeDilation * UE.GameplayStatics.GetGlobalTimeDilation(GlobalData_1.GlobalData.World) : e.A6n = Time_1.Time.TimeDilation, e.U6n = Time_1.Time.FlowTimeDilation, Net_1.Net.Call(26415, e, e => {
        var t, r, i, o;
        e && (t = MathUtils_1.MathUtils.LongToNumber(e.D6n), r = MathUtils_1.MathUtils.LongToNumber(e.pGs), i = MathUtils_1.MathUtils.LongToNumber(e.SGs), o = MathUtils_1.MathUtils.LongToNumber(e.QL_), e = MathUtils_1.MathUtils.LongToNumber(e.MGs), _a.TimeCheck(t, r, i, o, e))
    }))
}, TimeController.Qhh = new Map, TimeController.Zll = new Set, TimeController.$hh = !1, TimeController.NYs = e => {
    _a.$hh && (e = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(e))?.Valid && _a.Jhh(e, !0)
}, TimeController.WXf = new Set, TimeController.HXf = new Set;
//# sourceMappingURL=TimeController.js.map