"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UnopenedAreaCustomEffect = void 0;
const Log_1 = require("../../../Core/Common/Log");
OutAreaBorderConfigById_1 = require("../../../Core/Define/ConfigQuery/OutAreaBorderConfigById");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ICommon_1 = require("../../../UniverseEditor/Interface/ICommon");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
Global_1 = require("../../Global");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiLayerType_1 = require("../../Ui/Define/UiLayerType");
UiManager_1 = require("../../Ui/UiManager");
UiModel_1 = require("../../Ui/UiModel");
class UnopenedAreaCustomEffect
{
    constructor()
    {
        this.ForbidVehicleOnEnter = !1;
        this.d4v = void 0;
        this.m3y = "";
        this.m4v = void 0;
        this.g4v = 0;
        this.f4v = !1;
        this.C4v = [];
        this.PEv = !1;
        this.Oul = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "监听到传送Loading打开, 结束自定义未开放区域效果");
            this.y4v()
        }
    }
    QueryBorderConfig()
    {
        let e = ModelManager_1.ModelManager.AreaModel.GetCurrentAreaId();
        for (; 0 < e;)
        {
            var t = ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(e);
            if (!t) break;
            t = t.OutAreaBorderConfigId ?? 0;
            if (0 < t)
            {
                t = this.p4v(t, e);
                if (t) return t
            }
            t = ConfigManager_1.ConfigManager.AreaConfig.GetParentAreaId(e);
            if (t === e || t <= 0) break;
            e = t
        }
    }
    SetBorderConfig(e)
    {
        this.d4v = e
    }
    OnEnter()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "--------进入了未开放区域(自定义未开放区域效果)--------");
        this.v4v(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul), !0
    }
    OnExit()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "- - - - 离开了未开放区域(自定义未开放区域效果)- - - - ");
        this.y4v(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul)
    }
    Tick(e)
    {
        this.d4v && this.Mfp(e)
    }
    OnChangeRole(e, t)
    {
        this.f4v && t?.Valid && this.S4v(t);
        this.f4v && e?.Valid && this.M4v(e)
    }
    Clear()
    {
        this.y4v()
    }
    p4v(t, i)
    {
        var e = OutAreaBorderConfigById_1.configOutAreaBorderConfigById.GetConfig(t);
        if (e)
            if (e.Data) try
            {
                var r = JSON.parse(e.Data);
                return this.m3y = `OutAreaBorderConfig_${t}_TipText`, r
            }
        catch (e)
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Map", 80, "未开放区域配置JSON解析失败", e, ["Error", e.message], ["ConfigId", t], ["AreaId", i]) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 80, "未开放区域配置JSON解析失败", ["Error", e], ["ConfigId", t], ["AreaId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("TeleportMisc", 80, "未开放区域效果配置查询失败: Data为空", ["ConfigId", t], ["AreaId", i]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 80, "未开放区域效果配置查询失败: 未找到配置", ["ConfigId", t], ["AreaId", i])
    }
    v4v()
    {
        var e = this.d4v;
        e?.Type === ICommon_1.EOutAreaBorderType.TeleportTimer ? this.E4v(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 80, "未知的未开放区域效果类型", ["Type", e?.Type])
    }
    E4v(e)
    {
        this.ove();
        var t = e.OutAreaBorderTime;
        0 < t ? (this.g4v = t; this.UEv(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.g4v), Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "开启自定义未开放区域倒计时", ["Time", t]); this.m4v = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.I4v()
        }, t * MathUtils_1.MathUtils.SecondToMillisecond)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "自定义未开放区域无倒计时，直接传送"); this.T4v())
    }
    UEv(e)
    {
        var e = e.OutAreaBorderTipOption;
        e && e.Type === ICommon_1.EOutAreaBorderTipType.DownTimeTextTip && !this.PEv && (e = {
            TidCountDownTip: this.m3y
        }, UiManager_1.UiManager.OpenView("UnOpenedAreaCountDownFloatTips", e); this.PEv = !0)
    }
    AEv()
    {
        this.PEv && (UiManager_1.UiManager.CloseView("UnOpenedAreaCountDownFloatTips"); this.PEv = !1)
    }
    Mfp(e)
    {
        ModelManager_1.ModelManager.TeleportModel.IsTeleport || ModelManager_1.ModelManager.PlotModel.IsInPlot ? this.R4v(!0) : (this.R4v(!1), 0 < this.g4v && (this.g4v -= e * MathUtils_1.MathUtils.MillisecondToSecond, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.g4v)))
    }
    I4v()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "自定义未开放区域倒计时结束，开始传送");
        this.PEv && (this.PEv = !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate, 0);
        this.T4v();
        this.m4v = void 0
    }
    T4v()
    {
        var e, t;
        ModelManager_1.ModelManager.SceneTeamModel.IsAllDid() || (e = Protocol_1.Aki.Protocol.ECs.create(), (t = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)) && t.Info?.Name !== UiModel_1.UiModel.MainViewName ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "未开放区域传送: Normal层有非主界面UI显示, 使用默认过渡效果", ["TopViewName", t.Info?.Name]) : this.d4v && (e.M90 = this.d4v.TeleportTransitionConfigId), Net_1.Net.Call(17532, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23277)
        }))
    }
    ove()
    {
        var e = this.d4v?.OutAreaBorderEffectOption;
        if (e && e.Type === ICommon_1.EOutAreaBorderEffectType.BuffId)
        {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
            if (t?.Valid)
            {
                var i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t.Id);
                r = t.GetComponent(193);
                if (r && i)
                {
                    this.C4v = [];
                    for (const o of e.BuffIdList) r.AddBuff(o,
                    {
                        InstigatorId: i,
                        Reason: "UnOpenedAreaBorderEffect"
                    });
                    this.C4v.push(o);
                    this.f4v = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "添加未开放区域buff特效", ["BuffIds";
this.C4v])
                }
            }
        }
    }
    w4v()
    {
        if (this.f4v)
        {
            var e = (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)?.GetComponent(193);
            if (e)
                for (const t of this.C4v) e.RemoveBuff(t, -1, "UnOpenedAreaBorderEffect_Exit");
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "移除未开放区域buff特效", ["BuffIds";
this.C4v]);
            this.C4v = [];
            this.f4v = !1
        }
    }
    S4v(e)
    {
        var t = e.Entity?.GetComponent(193);
        if (t)
            for (const i of this.C4v) t.RemoveBuff(i, -1, "UnOpenedAreaBorderEffect_RoleChange")
    }
    M4v(e)
    {
        e = e.Entity;
        if (e?.Valid)
        {
            var t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e.Id);
            i = e.GetComponent(193);
            if (i && t)
                for (const r of this.C4v) i.AddBuff(r,
                {
                    InstigatorId: t,
                    Reason: "UnOpenedAreaBorderEffect_RoleChange"
                })
        }
    }
    R4v(e)
    {
        this.m4v && TimerSystem_1.FlowTimeTimerSystem.Has(this.m4v) && (e ? this.m4v.IsPause() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "暂停自定义未开放区域倒计时"); this.m4v.Pause()) : this.m4v.IsPause() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "恢复自定义未开放区域倒计时"); this.m4v.Resume()))
    }
    y4v()
    {
        this.w4v();
        this.AEv();
        this.m4v && TimerSystem_1.FlowTimeTimerSystem.Has(this.m4v) && TimerSystem_1.FlowTimeTimerSystem.Remove(this.m4v);
        this.m4v = void 0;
        this.g4v = 0;
        this.d4v = void 0;
        this.m3y = ""
    }
}
exports.UnopenedAreaCustomEffect = UnopenedAreaCustomEffect;
//# sourceMappingURL=UnopenedAreaCustomEffect.js.map
