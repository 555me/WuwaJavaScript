"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SeasonController = void 0;
const UE = require("ue");
AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
SeasonDefine_1 = require("./SeasonDefine");
seasonByQuarter = [3, 0, 1, 2];
QUARTER_COUNT = 4;
HOLD_EPSILON = 1e-4;
class SeasonController extends ControllerBase_1.ControllerBase
{
    static OnTick(e)
    {
        var o = ModelManager_1.ModelManager.SeasonModel;
        o && o.IsMaterialReady && (e = e * MathUtils_1.MathUtils.MillisecondToSecond, SeasonController.Yhv(o, e), SeasonController.zhv(o), SeasonController.eMv(o))
    }
    static OnLeaveLevel()
    {
        return ModelManager_1.ModelManager.SeasonModel?.ResetRuntime(), !0
    }
    static ApplyConfig(e, o, a)
    {
        var n = ModelManager_1.ModelManager.SeasonModel;
        if (n) switch (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "应用配置", ["volumeId", e], ["type", o.Type]), o.Type)
        {
            case "LoopSeasonChange":
                o.EnableLoop ? (SeasonController.Jhv(n, e), SeasonController.Zhv(n, o)) : (SeasonController.elv(n, e), SeasonController.tlv(n)), a?.(!0);
                break;
            case "SwitchSeason":
                SeasonController.Jhv(n, e), SeasonController.ilv(n, o, a);
                break;
            default:
                a?.(!0)
        }
        else a?.(!1)
    }
    static RegisterVolume(e)
    {
        ModelManager_1.ModelManager.SeasonModel?.RegisterVolume(e)
    }
    static UnregisterVolume(e)
    {
        ModelManager_1.ModelManager.SeasonModel?.UnregisterVolume(e)
    }
    static HandleVolumeEnter(e)
    {
        var o = ModelManager_1.ModelManager.SeasonModel;
        o && (e = e.SeasonAreaId, o.MarkPlayerInside(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "玩家进入 Volume", ["areaId", e], ["active", o.IsAreaActive(e)]), o.IsAreaActive(e)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "派发生效开始事件（overlap 触发）", ["areaId", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSeasonAreaEffectBegin, e))
    }
    static HandleVolumeExit(e)
    {
        var o;
        a = ModelManager_1.ModelManager.SeasonModel;
        a && (e = e.SeasonAreaId; o = a.IsPlayerInside(e), a.MarkPlayerOutside(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "玩家退出 Volume", ["areaId", e], ["wasInside", o], ["active", a.IsAreaActive(e)]), o) && a.IsAreaActive(e) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "派发生效结束事件（overlap 触发）", ["areaId", e]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSeasonAreaEffectEnd, e))
    }
    static GetSeasonByAreaId(e)
    {
        var o = ModelManager_1.ModelManager.SeasonModel;
        if (o && o.IsAreaActive(e)) return SeasonController.rlv(o.CurrentValue).Season
    }
    static tlv(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "停止循环", ["phase", (0, SeasonDefine_1.formatDriverPhase)(e.DriverPhase)]);
        e.LoopConfig = void 0;
        e.LoopState = void 0;
        1 === e.DriverPhase && SeasonController.olv(e, 0)
    }
    static Zhv(e, o)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "启动或替换循环", ["phase", (0, SeasonDefine_1.formatDriverPhase)(e.DriverPhase)]);
        e.LoopConfig = o, 2 !== e.DriverPhase && SeasonController.nlv(e)
    }
    static nlv(e)
    {
        var o, a;
        e.LoopConfig ? (o = SeasonController.rlv(e.CurrentValue); a = SeasonController.slv(e.CurrentValue, o, e); e.LoopState = {
            CurrentSeason: o.Season,
            Phase: o.Phase,
            PhaseElapsed: a
        }, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "进入循环", ["season", (0, SeasonDefine_1.formatSeason)(o.Season)], ["subPhase", (0, SeasonDefine_1.formatLoopPhase)(o.Phase)], ["value", e.CurrentValue], ["phaseElapsed", a]), SeasonController.olv(e, 1)) : SeasonController.olv(e, 0)
    }
    static Jhv(e, o)
    {
        0 === o || e.IsAreaActive(o) || (e.ActivateArea(o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "激活区域", ["areaId", o]), e.IsPlayerInside(o) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "派发生效开始事件（区域激活触发）", ["areaId", o]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSeasonAreaEffectBegin, o)))
    }
    static elv(e, o)
    {
        0 !== o && e.IsAreaActive(o) && (e.IsPlayerInside(o) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "派发生效结束事件（区域失活触发）", ["areaId", o]), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSeasonAreaEffectEnd, o)), e.DeactivateArea(o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Season", 18, "失活区域", ["areaId", o])
    }
    static ilv(e, o, a)
    {
        var n = (0, SeasonDefine_1.getSeasonTimelineValue)(o.Season);
        r = SeasonController.EB1(e.CurrentValue, n);
        e.PushSwitchJob(o, n, r, a), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "推入切换任务", ["targetSeason", (0, SeasonDefine_1.formatSeason)(o.Season)], ["targetValue", n], ["distance", r], ["speed", o.TransitionSpeed]), 2 !== e.DriverPhase && SeasonController.olv(e, 2)
    }
    static Ebv(e, o)
    {
        var a = e.OnComplete;
        if (a)
        {
            e.OnComplete = void 0;
            try
            {
                a(o)
            }
            catch (e)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Season", 18, "切换回调抛异常", ["error", e?.message ?? String(e)])
            }
        }
    }
    static olv(e, o)
    {
        e.DriverPhase !== o && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "驱动阶段切换", ["from", (0, SeasonDefine_1.formatDriverPhase)(e.DriverPhase)], ["to", (0, SeasonDefine_1.formatDriverPhase)(o)]); e.DriverPhase = o)
    }
    static Yhv(e, o)
    {
        switch (e.DriverPhase)
        {
            case 2:
                SeasonController.alv(e, o);
                break;
            case 1:
                SeasonController.hlv(e, o)
        }
    }
    static alv(e, o)
    {
        var a = e.PeekSwitchHead();
        a ? (o = a.Speed * o) < a.RemainDistance ? (e.CurrentValue = SeasonController.llv(e.CurrentValue + o), a.RemainDistance -= o) : (e.CurrentValue = a.TargetValue, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "切换任务完成", ["season", (0, SeasonDefine_1.formatSeason)(a.TargetSeason)], ["value", a.TargetValue]), (o = e.PopSwitchHead()) && SeasonController.Ebv(o, !0), e.PeekSwitchHead() || SeasonController._lv(e)) : SeasonController._lv(e)
    }
    static _lv(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "退出切换", ["hasLoop", !!e.LoopConfig]), e.LoopConfig ? SeasonController.nlv(e) : SeasonController.olv(e, 0)
    }
    static hlv(e, o)
    {
        var a = e.LoopConfig;
        n = e.LoopState;
        a && n ? !((a = SeasonController.ulv(e, n.CurrentSeason, n.Phase)) <= 0) && o < a - n.PhaseElapsed ? (n.PhaseElapsed += o; e.CurrentValue = SeasonController.clv(n, a)) : SeasonController.dlv(e, n) : SeasonController.olv(e, 0)
    }
    static ulv(e, o, a)
    {
        e = SeasonController.mlv(e, o);
        return 0 === a ? e.HoldTime : e.SwitchTime
    }
    static clv(e, o)
    {
        return 0 === e.Phase ? (0, SeasonDefine_1.getSeasonTimelineValue)(e.CurrentSeason) : SeasonController.glv(e.CurrentSeason, (0, SeasonDefine_1.getNextSeasonInLoop)(e.CurrentSeason), e.PhaseElapsed / o)
    }
    static dlv(e, o)
    {
        0 === o.Phase ? o.Phase = 1 : (o.CurrentSeason = (0, SeasonDefine_1.getNextSeasonInLoop)(o.CurrentSeason); o.Phase = 0);
        o.PhaseElapsed = 0;
        e.CurrentValue = (0, SeasonDefine_1.getSeasonTimelineValue)(o.CurrentSeason), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "循环子阶段切换", ["season", (0, SeasonDefine_1.formatSeason)(o.CurrentSeason)], ["subPhase", (0, SeasonDefine_1.formatLoopPhase)(o.Phase)], ["value", e.CurrentValue])
    }
    static rlv(e)
    {
        var e = SeasonController.llv(e);
        o = e * QUARTER_COUNT;
        o = Math.floor(o + HOLD_EPSILON * QUARTER_COUNT) % QUARTER_COUNT;
        a = o / QUARTER_COUNT;
        e = Math.abs(e - a);
        a = e < HOLD_EPSILON || e > 1 - HOLD_EPSILON ? 0 : 1;
        return {
            Season: seasonByQuarter[o],
            Phase: a
        }
    }
    static slv(e, o, a)
    {
        if (0 === o.Phase) return 0;
        a = SeasonController.mlv(a, o.Season).SwitchTime;
        if (a <= 0) return 0;
        var n = (0, SeasonDefine_1.getSeasonTimelineValue)(o.Season);
        let r = (0, SeasonDefine_1.getSeasonTimelineValue)((0, SeasonDefine_1.getNextSeasonInLoop)(o.Season));
        return r <= n && (r += 1), ((e < n ? e + 1 : e) - n) / (r - n) * a
    }
    static glv(e, o, a)
    {
        e = (0, SeasonDefine_1.getSeasonTimelineValue)(e);
        let n = (0, SeasonDefine_1.getSeasonTimelineValue)(o);
        return n <= e && (n += 1), SeasonController.llv(e + (n - e) * a)
    }
    static EB1(e, o)
    {
        o = (o - e) % 1;
        return o < 0 ? 1 + o : o
    }
    static llv(e)
    {
        return e % 1
    }
    static mlv(e, o)
    {
        return e.LoopConfigByIndex[o]
    }
    static zhv(e)
    {
        if (e.LastWrittenValue === e.CurrentValue) SeasonController.flv && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "MPC 写入结束", ["value", e.CurrentValue]); SeasonController.flv = !1);
        else
        {
            var o = e.MaterialAsset;
            a = e.TimelineParamName;
            n = GlobalData_1.GlobalData.GameInstance?.GetWorld();
            if (o && a && n) try
            {
                UE.KismetMaterialLibrary.SetScalarParameterValue(n, o, a, e.CurrentValue), AudioSystem_1.AudioSystem.SetRtpcValue(SeasonDefine_1.SEASON_AUDIO_RTPC, e.CurrentValue), SeasonController.flv || (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Season", 18, "MPC 写入开始", ["value", e.CurrentValue], ["prev", e.LastWrittenValue]); SeasonController.flv = !0);
                e.LastWrittenValue = e.CurrentValue
            }
            catch (e)
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("Season", 18, "写 MPC 失败", ["error", e?.message ?? String(e)])
            }
        }
    }
    static eMv(e)
    {
        var o = SeasonController.rlv(e.CurrentValue).Season;
        e.LastReportedSeason !== o && (e.LastReportedSeason = o, AudioSystem_1.AudioSystem.SetState(SeasonDefine_1.SEASON_AUDIO_STATE_GROUP, (0, SeasonDefine_1.getSeasonAudioName)(o)), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Season", 18, "下发季节音频状态", ["season", (0, SeasonDefine_1.formatSeason)(o)])
    }
}(exports.SeasonController = SeasonController).flv = !1;
//# sourceMappingURL=SeasonController.js.map
