"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TimeController = void 0;
const UE = require("ue");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
EntitySystem_1 = require("../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
FormationAttributeController_1 = require("../../Module/Abilities/FormationAttributeController");
SkillCdController_1 = require("../../Module/Battle/SkillCdController");
BulletUtil_1 = require("../../NewWorld/Bullet/BulletUtil");
CombatLog_1 = require("../../Utils/CombatLog");
TIME_STOP_DISTANCE = 2e4;
ABSOLUTE_TIME_STOP_TARGET_LOCK = "ANS AbsoluteTimeStop Other";
ABSOLUTE_TIME_STOP_SELF_LOCK = "ANS AbsoluteTimeStop Self";
ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK = "ANS AbsoluteTimeStop Other Scale";
TIME_STOP_REQUEST_SELF_LOCK = "TIME_STOP_REQUEST_SELF_LOCK";
class TimeController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharBornFinished; this.NYs), !0
    }
    static OnTick(t)
    {}
    static OnClear()
    {
        return EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharBornFinished; this.NYs), void 0 !== this.FBe && (TimerSystem_1.TimerSystem.Remove(this.FBe); this.FBe = void 0), !0
    }
    static $gp(t)
    {
        return t <= 0 ? 0 : MathUtils_1.MathUtils.Clamp(t, 0, 1)
    }
    static Wgp(t)
    {
        let e = 1;
        i = !1;
        for (const r of t)
        {
            if (i = !0, r.TimeScale <= 0) return 0;
            e = Math.min(e, r.TimeScale)
        }
        return i ? e : 1
    }
    static AddLock(t, e; i = 0)
    {
        return this.Qhh.has(t) ? (CombatLog_1.CombatLog.Error("Skill", t, "同一实体重复添加时停，将不被处理"), !1) : (this.Qhh.set(t,
        {
            StopMove: e,
            TimeScale: this.$gp(i)
        }), EntitySystem_1.EntitySystem.Get(t)?.GetComponent(137)?.AddNormalizeTimeScaleLock(ABSOLUTE_TIME_STOP_SELF_LOCK); this.Khh(), !0)
    }
    static RemoveLock(t)
    {
        return !!this.Qhh.delete(t) && (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(137)?.RemoveNormalizeTimeScaleLock(ABSOLUTE_TIME_STOP_SELF_LOCK); this.Khh(), !0)
    }
    static Khh()
    {
        ModelManager_1.ModelManager.GameModeModel?.IsMulti && this.Qhh.clear();
        var t = new Array;
        for (const o of this.Qhh.keys())
        {
            var e = EntitySystem_1.EntitySystem.Get(o);
            e && e?.Valid || t.push(o)
        }
        for (const l of t) this.Qhh.delete(l);
        var i = 0 < this.Qhh.size;
        r = this.Kgp();
        _ = this.Wgp(this.Qhh.values());
        this.$hh === i && !i && this.Qgp === r && this.Xgp === _ || (this.$hh = i; this.Qgp = r; this.Xgp = _; this.$hh ? this.Xhh(r, _) : this.Yhh())
    }
    static Kgp()
    {
        let t = !0;
        for (const e of this.Qhh.values())
            if (!e.StopMove)
            {
                t = !1;
                break
            } return t
    }
    static Xhh(t, e)
    {
        var i = [];
        ModelManager_1.ModelManager.CreatureModel.GetEntitiesInRange(TIME_STOP_DISTANCE, 496, i, !0, !0);
        for (const r of i)
            if (r.IsInit)
                if (this.Qhh.has(r.Id)) this.zhh(r);
                else
                {
                    {
                        let t = r;
                        e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(t.Entity?.GetComponent(0)?.GetSummonerId() ?? -1);
                        i = !1;
                        for (; e && e !== t;)
                        {
                            if (this.Qhh.has(e.Id))
                            {
                                i = !0;
                                break
                            }
                            t = e;
                            e = ModelManager_1.ModelManager.CreatureModel?.GetEntity(e.Entity?.GetComponent(0)?.GetSummonerId() ?? -1)
                        }
                        if (i)
                        {
                            this.zhh(r);
                            continue
                        }
                    }
                    this.Jhh(r, t, e)
                }
    }
    static Yhh()
    {
        for (const t of [...this.Zll]) t.Valid && this.zhh(t)
    }
    static Jhh(t, e, i)
    {
        this.Zll.add(t);
        var r = t.Entity?.GetComponent(137);
        _ = t.Entity?.GetComponent(50);
        r?.RemoveForceTimeScale(ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK), r?.RemovePauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), _?.RemovePauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK);
        this.zgp(t.Id), i <= 0 ? (r?.AddPauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), e && _?.AddPauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), BulletUtil_1.BulletUtil.FrozenCharacterBullet(t.Id)) : (r?.AddForceTimeScale(i, ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK, !1, 9), BulletUtil_1.BulletUtil.UnFrozenCharacterBullet(t.Id); e = this.Jgp(t.Id), BulletUtil_1.BulletUtil.SetCharacterBulletTimeScale(t.Id, i, e))
    }
    static zhh(t)
    {
        this.Zll.delete(t);
        var e = t.Entity?.GetComponent(137);
        e?.RemoveForceTimeScale(ABSOLUTE_TIME_STOP_TARGET_SCALE_LOCK), e?.RemovePauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), (t.Entity?.GetComponent(50))?.RemovePauseLock(ABSOLUTE_TIME_STOP_TARGET_LOCK), BulletUtil_1.BulletUtil.UnFrozenCharacterBullet(t.Id);
        this.zgp(t.Id)
    }
    static Jgp(t)
    {
        let e = this.Zgp.get(t);
        return e || (e = new Map; this.Zgp.set(t, e)), e
    }
    static zgp(t)
    {
        var e = this.Zgp.get(t);
        e && (BulletUtil_1.BulletUtil.RemoveCharacterBulletTimeScale(t, e); this.Zgp.delete(t))
    }
    static AddTimeStopRequestLock(t; e = 0)
    {
        return this.efp.has(t) ? (CombatLog_1.CombatLog.Error("Skill", t, "同一实体重复添加副本时停请求，将不被处理"), !1) : (this.efp.set(t,
        {
            StopMove: !1,
            TimeScale: this.$gp(e)
        }), EntitySystem_1.EntitySystem.Get(t)?.GetComponent(137)?.AddNormalizeTimeScaleLock(TIME_STOP_REQUEST_SELF_LOCK); this.tfp(), !0)
    }
    static RemoveTimeStopRequestLock(t)
    {
        return !!this.efp.delete(t) && (EntitySystem_1.EntitySystem.Get(t)?.GetComponent(137)?.RemoveNormalizeTimeScaleLock(TIME_STOP_REQUEST_SELF_LOCK); this.tfp(), !0)
    }
    static tfp()
    {
        var t = this.Wgp(this.efp.values());
        0 === this.efp.size ? this.$Xf() : 1 !== this.efp.size && this.ifp === t || this.jXf(t)
    }
    static jXf(t)
    {
        this.ifp = t;
        var e = ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation;
        i = MathUtils_1.MathUtils.Clamp(t, 0, 1);
        e = t <= 0 ? 0 : e * i;
        Time_1.Time.SetFlowTimeDilation(e);
        for (const r of ModelManager_1.ModelManager.CreatureModel?.GetAllEntities() ?? []) r.IsInit && ((r.Entity?.GetComponent(189))?.AddPauseLock("ANS AbsoluteTimeStop", t); this.WXf.add(r));
        FormationAttributeController_1.FormationAttributeController.AddPauseLock("ANS AbsoluteTimeStop", t), SkillCdController_1.SkillCdController.Pause(0, t <= 0)
    }
    static $Xf()
    {
        this.ifp = 1, Time_1.Time.SetFlowTimeDilation(ModelManager_1.ModelManager.CharacterModel.InverseSelfCenteredTimeDilation);
        for (const t of this.WXf)(t.Entity?.GetComponent(189))?.RemovePauseLock("ANS AbsoluteTimeStop");
        this.WXf.clear(), FormationAttributeController_1.FormationAttributeController.RemovePauseLock("ANS AbsoluteTimeStop"), SkillCdController_1.SkillCdController.Pause(0, !1)
    }
}
exports.TimeController = TimeController, (_a = TimeController).vP_ = 0;
TimeController.VBe = 0;
TimeController.FBe = void 0;
TimeController.nye = () =>
{
    _a.FBe || (_a.FBe = TimerSystem_1.TimerSystem.Forever(_a.TimeCheckRequest, 3e3))
};
TimeController.TimeCheck = (t, e, i, r, _) =>
{
    var o = _a.vP_;
    l = _a.VBe;
    _a.vP_ = _ - Time_1.Time.FlowTime;
    _a.VBe = Number(i) - Time_1.Time.WorldTime, Time_1.Time.SyncTime(e, r, _a.vP_, _a.VBe), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncTime, e, r, _a.vP_, _a.VBe), (3e3 < _a.VBe - l || 3e3 < _a.vP_ - o) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 35, "对时通知", ["clientTime", t], ["serverTime", e], ["serverStopTime", i], ["PredictedServerCombatTimeOffset", _a.vP_], ["PredictedServerStopTimeOffset", _a.VBe])
};
TimeController.TimeCheckNotify = t =>
{
    var e = MathUtils_1.MathUtils.LongToNumber(t.D6n);
    i = MathUtils_1.MathUtils.LongToNumber(t.pGs);
    r = MathUtils_1.MathUtils.LongToNumber(t.SGs);
    _ = MathUtils_1.MathUtils.LongToNumber(t.QL_);
    t = MathUtils_1.MathUtils.LongToNumber(t.MGs);
    _a.TimeCheck(e, i, r, _, t)
};
TimeController.TimeCheckRequest = () =>
{
    var t;
    Net_1.Net.IsServerConnected() && ((t = Protocol_1.Aki.Protocol.WCs.create()).D6n = Time_1.Time.WorldTime, Info_1.Info.IsBuildDevelopmentOrDebug ? t.A6n = Time_1.Time.TimeDilation * UE.GameplayStatics.GetGlobalTimeDilation(GlobalData_1.GlobalData.World) : t.A6n = Time_1.Time.TimeDilation; t.U6n = Time_1.Time.FlowTimeDilation, Net_1.Net.Call(21575, t; t =>
    {
        var e, i, r, _;
        t && (e = MathUtils_1.MathUtils.LongToNumber(t.D6n); i = MathUtils_1.MathUtils.LongToNumber(t.pGs); r = MathUtils_1.MathUtils.LongToNumber(t.SGs); _ = MathUtils_1.MathUtils.LongToNumber(t.QL_); t = MathUtils_1.MathUtils.LongToNumber(t.MGs), _a.TimeCheck(e, i, r, _, t))
    }))
};
TimeController.Qhh = new Map;
TimeController.Zll = new Set;
TimeController.Zgp = new Map, TimeController.$hh = !1;
TimeController.Qgp = !0;
TimeController.Xgp = 0;
TimeController.NYs = t =>
{
    _a.$hh && (t = ModelManager_1.ModelManager.CreatureModel?.GetEntityById(t))?.Valid && _a.Jhh(t, _a.Qgp, _a.Xgp)
};
TimeController.WXf = new Set;
TimeController.efp = new Map;
TimeController.ifp = 1;
//# sourceMappingURL=TimeController.js.map
