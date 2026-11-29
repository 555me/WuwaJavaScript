"use strict";
var _a;
__decorate = this && this.__decorate || function (e, o, t, l)
{
    var a;
    r = arguments.length;
    s = r < 3 ? o : null === l ? l = Object.getOwnPropertyDescriptor(o, t) : l;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, o, t, l);
    else
        for (var i = e.length - 1; 0 <= i; i--)(a = e[i]) && (s = (r < 3 ? a(s) : 3 < r ? a(o, t, s) : a(o, t)) || s);
    return 3 < r && s && Object.defineProperty(o, t, s), s
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SkillMessageController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Time_1 = require("../../../Core/Common/Time");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ModelManager_1 = require("../../Manager/ModelManager");
CombatLog_1 = require("../../Utils/CombatLog");
CombatMessage_1 = require("./CombatMessage");
SKILL_PLAY_MONTAGE = 1;
class SkillMessageController extends ControllerBase_1.ControllerBase
{
    static AddSkillMessageId(e)
    {
        this.UIt.add(e)
    }
    static OnInit()
    {
        return Net_1.Net.Register(19891, SkillMessageController.sCc), !0
    }
    static OnClear()
    {
        return Net_1.Net.UnRegister(19891), SkillMessageController.UIt.clear(), !0
    }
    static PreUseSkillNotify(e, o)
    {
        e = e?.GetComponent(64);
        return !(e && !e.PreSwitchRemoteFightState(o.dVn.mVn))
    }
    static UseSkillNotify(e, o, t)
    {
        var l;
        e && o && o.dVn && o.dVn.r5n ? o.dVn.s5n && (t = MathUtils_1.MathUtils.LongToBigInt(t.$8n); e = e.GetComponent(45); l = MathUtils_1.MathUtils.LongToNumber(o.dVn.CVn), e?.SimulatedBeginSkill(MathUtils_1.MathUtils.LongToNumber(o.dVn.r5n), l, o.dVn.gVn, .001 * o.dVn.n5n, t)) && SkillMessageController.UIt.add(t) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 14, "[CreatureController.UseSkillNotify] 服务器返回参数有误。")
    }
    static SkillNotify(e, o, t)
    {
        var l;
        a = e?.GetComponent(45);
        a ? (l = MathUtils_1.MathUtils.LongToBigInt(t.X8n), SkillMessageController.UIt.has(l) ? o.pVn.fVn === SKILL_PLAY_MONTAGE && (CombatLog_1.CombatLog.Debug("Skill", e, "播放蒙太奇通知", ["技能Id", o.dVn.r5n], ["MontageIndex", o.pVn.lVn]); l = MathUtils_1.MathUtils.LongToBigInt(t.$8n), a.SimulatePlayMontage(o.dVn?.r5n ? MathUtils_1.MathUtils.LongToNumber(o.dVn?.r5n) : 0, o.pVn.lVn, o.pVn.vVn, o.pVn.MVn, o.pVn.SVn, l)) : CombatLog_1.CombatLog.Info("Skill", e, "技能释放未被确认，拒绝其后续行为", ["技能Id", o.dVn.r5n])) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 14, "[CreatureController.SkillNotify] 不存在skillComponent。")
    }
    static EndSkillNotify(e, o, t)
    {
        o.dVn && o.dVn.s5n ? (t = MathUtils_1.MathUtils.LongToBigInt(t.X8n), SkillMessageController.UIt.delete(t), (e?.GetComponent(45))?.SimulateEndSkill(MathUtils_1.MathUtils.LongToNumber(o.dVn.r5n))) : Log_1.Log.CheckError() && Log_1.Log.Error("World", 3, "[CreatureController.EndSkillNotify] 服务器返回参数有误。")
    }
    static UseSkillRequest(o, e, t)
    {
        const l = o.GetComponent(45);
        var a = e.SkillId;
        r = e.SkillInfo.AutonomouslyBySimulate;
        s = e.SkillInfo.MoveControllerTime;
        i = e.InterruptLevel;
        _ = e.PreContextId;
        n = e.MNc;
        g = Protocol_1.Aki.Protocol.b3n.create();
        a = (g.dVn = Protocol_1.Aki.Protocol.W3s.create(); g.dVn.r5n = a, ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t));
        g.dVn.CVn = MathUtils_1.MathUtils.NumberToLong(a);
        g.dVn.J8n = Time_1.Time.NowSeconds;
        g.dVn.gVn = r;
        g.dVn.n5n = 1e3 * s;
        g.dVn.EVn = i;
        g.Qh1 = e.BattleContext?.BattleFlags.map(e => GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e)) ?? [];
        const c = e.FightStateHandle;
        return c && (g.dVn.mVn = l.FightStateComp?.GetFightState() ?? 0), CombatLog_1.CombatLog.Debug("FightState", o, "UseSkillRequest", ["FightState", g.dVn.mVn], ["PreContextId", _], ["CombatMessageId", n]), CombatMessage_1.CombatNet.Call(22910, o, g; e =>
        {
            o.IsEnd || (e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs ? c && l.FightStateComp?.ConfirmState(c) : (CombatLog_1.CombatLog.Info("Skill", o, "技能释放服务器拒绝，技能终止", ["技能Id", e.dVn?.r5n]), l.EndSkill(MathUtils_1.MathUtils.LongToNumber(e.dVn.r5n), "SkillMessageController.UseSkillRequest")))
        }, _, n), !0
    }
    static EndSkillRequest(e, o, t)
    {
        var l;
        return e ? ((l = Protocol_1.Aki.Protocol.ne_.create()).dVn = Protocol_1.Aki.Protocol.W3s.create(); l.dVn.r5n = o; l.dVn.J8n = Time_1.Time.NowSeconds; l.x9n = t.Reason; l.WSl = Protocol_1.Aki.Protocol.WSl.create(); l.WSl.F4n = t.EntityId; l.WSl.r5n = t.SkillId; l.WSl.Mjn = t.BulletId, CombatMessage_1.CombatNet.Send(22719, e, l), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("MultiplayerCombat", 14, "[CreatureController.EndSkillRequest] entityId无效。", ["EntityId", void 0]), !1)
    }
    static MontageRequest(o, e, t, l, a; r = 1; s = ""; i = 0; _ = void 0; n = void 0)
    {
        const g = Number(t);
        CombatLog_1.CombatLog.Debug("Skill", o, "播放蒙太奇请求", ["技能Id", g], ["MontageIndex", a], ["preCombatMessageId", _], ["combatMessageId", n], ["speedRatio", r]);
        t = Protocol_1.Aki.Protocol.W3s.create();
        t.r5n = g;
        t.CVn = l;
        t.J8n = Time_1.Time.NowSeconds;
        l = Protocol_1.Aki.Protocol.T4s.create();
        l.fVn = e;
        l.lVn = a;
        l.vVn = r;
        l.MVn = s;
        l.SVn = i;
        e = Protocol_1.Aki.Protocol.w3n.create();
        e.dVn = t;
        e.pVn = l, CombatMessage_1.CombatNet.Call(18235, o, e; e =>
        {
            if (!o.IsEnd) switch (e.Q4n)
            {
                case Protocol_1.Aki.Protocol.Q4n.KRs:
                case Protocol_1.Aki.Protocol.Q4n.Proto_ErrCombatSkillGAHandleGetEntityFailed:
                    break;
                default:
                    CombatLog_1.CombatLog.Error("Skill", o, "播放蒙太奇请求失败", ["技能Id", g], ["ErrorCode", e?.Q4n])
            }
        }, _, n)
    }
    static AnimNotifyRequest(e, o, t, l; a = void 0; r = void 0)
    {
        CombatLog_1.CombatLog.Debug("Skill", e, "播放蒙太奇AN", ["技能Id", o], ["MontageIndex", t], ["animNotifyIndex", l], ["preCombatMessageId", a], ["combatMessageId", r]);
        var s = Protocol_1.Aki.Protocol.Pe_.create();
        s.yVn = l;
        s.lVn = t;
        s.r5n = o, CombatMessage_1.CombatNet.Send(29253, e, Protocol_1.Aki.Protocol.Pe_.create(s), a, r)
    }
    static PassiveSkillAddRequest(e, o; t = void 0)
    {
        CombatLog_1.CombatLog.Info("Skill", e, "添加被动Request", ["被动技能Id", o]);
        var l = Protocol_1.Aki.Protocol.Be_.create();
        a = (l.IVn = MathUtils_1.MathUtils.NumberToLong(o); l.TVn = e.GetComponent(0).GetCreatureDataId(), ModelManager_1.ModelManager.CombatMessageModel.GenMessageId());
        return 0n === t && CombatLog_1.CombatLog.Error("Message", e, "请求服务器添加被动技能时，发送的PreMessageId无效", ["entity", e], ["skillId", o], ["preCombatMessageId", t], ["combatMessageId", a]), CombatMessage_1.CombatNet.Send(17201, e, Protocol_1.Aki.Protocol.Be_.create(l), t, a), a
    }
    static PassiveSkillRemoveRequest(e, o; t = void 0; l = void 0)
    {
        CombatLog_1.CombatLog.Info("Skill", e, "移除被动Request", ["被动技能Id", o]);
        var a = Protocol_1.Aki.Protocol.je_.create();
        a.IVn = MathUtils_1.MathUtils.NumberToLong(o);
        a.TVn = e.GetComponent(0).GetCreatureDataId(), CombatMessage_1.CombatNet.Send(26813, e, Protocol_1.Aki.Protocol.je_.create(a), t, l)
    }
    static aCc(e, o)
    {
        this.ClosePrintDebugFightErrInfo || CombatLog_1.CombatLog.Error("Message", void 0, e, ["info", o])
    }
}(_a = SkillMessageController).CloseMonsterServerLogic = !1;
SkillMessageController.ClosePrintDebugFightErrInfo = !0;
SkillMessageController.UIt = new Set;
SkillMessageController.sCc = e =>
{
    switch (e.Q4n)
    {
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrConfSkillNotExist:
            _a.aCc("技能配置未找到", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrSkillCD:
            _a.aCc("技能CD中", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrContextCheckFail:
            _a.aCc("技能上下文校验报错", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayMontageButNoSkill:
            _a.aCc("蒙太奇对应的技能未释放成功", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrMontageConfigNotFound:
            _a.aCc("蒙太奇配置未找到", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrANConfigNotFound:
            _a.aCc("AN配置未找到", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrBulletConfigNotFound:
            _a.aCc("子弹配置未找到", e.GNs);
            break;
        case Protocol_1.Aki.Protocol.Q4n.Proto_ErrNoBuffConf:
            _a.aCc("BUFF配置未找到", e.GNs);
            break;
        default:
            _a.aCc("未支持的ErrorCode", e.GNs)
    }
}, __decorate([CombatMessage_1.CombatNet.Preprocess("DFn")], SkillMessageController, "PreUseSkillNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("DFn", !0, !0)], SkillMessageController, "UseSkillNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("LFn", !0, !0)], SkillMessageController, "SkillNotify", null), __decorate([CombatMessage_1.CombatNet.Listen("AFn", !0, !0)], SkillMessageController, "EndSkillNotify", null);
exports.SkillMessageController = SkillMessageController;
//# sourceMappingURL=SkillMessageController.js.map
