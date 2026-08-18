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
        this.tDv = void 0;
        this.Xhy = "";
        this.iDv = void 0;
        this.rDv = 0;
        this.oDv = !1;
        this.nDv = [];
        this.y0v = !1;
        this.Oul = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "监听到传送Loading打开, 结束自定义未开放区域效果");
            this.hDv()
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
                t = this.sDv(t, e);
                if (t) return t
            }
            t = ConfigManager_1.ConfigManager.AreaConfig.GetParentAreaId(e);
            if (t === e || t <= 0) break;
            e = t
        }
    }
    SetBorderConfig(e)
    {
        this.tDv = e
    }
    OnEnter()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "--------进入了未开放区域(自定义未开放区域效果)--------");
        this.aDv(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul), !0
    }
    OnExit()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "- - - - 离开了未开放区域(自定义未开放区域效果)- - - - ");
        this.hDv(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul)
    }
    Tick(e)
    {
        this.tDv && this.Mfp(e)
    }
    OnChangeRole(e, t)
    {
        this.oDv && t?.Valid && this.lDv(t);
        this.oDv && e?.Valid && this._Dv(e)
    }
    Clear()
    {
        this.hDv()
    }
    sDv(t, i)
    {
        var e = OutAreaBorderConfigById_1.configOutAreaBorderConfigById.GetConfig(t);
        if (e)
            if (e.Data) try
            {
                var r = JSON.parse(e.Data);
                return this.Xhy = `OutAreaBorderConfig_${t}_TipText`, r
            }
        catch (e)
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Map", 80, "未开放区域配置JSON解析失败", e, ["Error", e.message], ["ConfigId", t], ["AreaId", i]) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 80, "未开放区域配置JSON解析失败", ["Error", e], ["ConfigId", t], ["AreaId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("TeleportMisc", 80, "未开放区域效果配置查询失败: Data为空", ["ConfigId", t], ["AreaId", i]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 80, "未开放区域效果配置查询失败: 未找到配置", ["ConfigId", t], ["AreaId", i])
    }
    aDv()
    {
        var e = this.tDv;
        e?.Type === ICommon_1.EOutAreaBorderType.TeleportTimer ? this.uDv(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 80, "未知的未开放区域效果类型", ["Type", e?.Type])
    }
    uDv(e)
    {
        this.ove();
        var t = e.OutAreaBorderTime;
        0 < t ? (this.rDv = t; this.M0v(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.rDv), Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "开启自定义未开放区域倒计时", ["Time", t]); this.iDv = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.cDv()
        }, t * MathUtils_1.MathUtils.SecondToMillisecond)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "自定义未开放区域无倒计时，直接传送"); this.dDv())
    }
    M0v(e)
    {
        var e = e.OutAreaBorderTipOption;
        e && e.Type === ICommon_1.EOutAreaBorderTipType.DownTimeTextTip && !this.y0v && (e = {
            TidCountDownTip: this.Xhy
        }, UiManager_1.UiManager.OpenView("UnOpenedAreaCountDownFloatTips", e); this.y0v = !0)
    }
    S0v()
    {
        this.y0v && (UiManager_1.UiManager.CloseView("UnOpenedAreaCountDownFloatTips"); this.y0v = !1)
    }
    Mfp(e)
    {
        ModelManager_1.ModelManager.TeleportModel.IsTeleport || ModelManager_1.ModelManager.PlotModel.IsInPlot ? this.mDv(!0) : (this.mDv(!1), 0 < this.rDv && (this.rDv -= e * MathUtils_1.MathUtils.MillisecondToSecond, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.rDv)))
    }
    cDv()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "自定义未开放区域倒计时结束，开始传送");
        this.y0v && (this.y0v = !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate, 0);
        this.dDv();
        this.iDv = void 0
    }
    dDv()
    {
        var e, t;
        ModelManager_1.ModelManager.SceneTeamModel.IsAllDid() || (e = Protocol_1.Aki.Protocol.ECs.create(), (t = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)) && t.Info?.Name !== UiModel_1.UiModel.MainViewName ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "未开放区域传送: Normal层有非主界面UI显示, 使用默认过渡效果", ["TopViewName", t.Info?.Name]) : this.tDv && (e.s90 = this.tDv.TeleportTransitionConfigId), Net_1.Net.Call(15466, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21402)
        }))
    }
    ove()
    {
        var e = this.tDv?.OutAreaBorderEffectOption;
        if (e && e.Type === ICommon_1.EOutAreaBorderEffectType.BuffId)
        {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
            if (t?.Valid)
            {
                var i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t.Id);
                r = t.GetComponent(189);
                if (r && i)
                {
                    this.nDv = [];
                    for (const o of e.BuffIdList) r.AddBuff(o,
                    {
                        InstigatorId: i,
                        Reason: "UnOpenedAreaBorderEffect"
                    });
                    this.nDv.push(o);
                    this.oDv = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "添加未开放区域buff特效", ["BuffIds";
this.nDv])
                }
            }
        }
    }
    gDv()
    {
        if (this.oDv)
        {
            var e = (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)?.GetComponent(189);
            if (e)
                for (const t of this.nDv) e.RemoveBuff(t, -1, "UnOpenedAreaBorderEffect_Exit");
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "移除未开放区域buff特效", ["BuffIds";
this.nDv]);
            this.nDv = [];
            this.oDv = !1
        }
    }
    lDv(e)
    {
        var t = e.Entity?.GetComponent(189);
        if (t)
            for (const i of this.nDv) t.RemoveBuff(i, -1, "UnOpenedAreaBorderEffect_RoleChange")
    }
    _Dv(e)
    {
        e = e.Entity;
        if (e?.Valid)
        {
            var t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e.Id);
            i = e.GetComponent(189);
            if (i && t)
                for (const r of this.nDv) i.AddBuff(r,
                {
                    InstigatorId: t,
                    Reason: "UnOpenedAreaBorderEffect_RoleChange"
                })
        }
    }
    mDv(e)
    {
        this.iDv && TimerSystem_1.FlowTimeTimerSystem.Has(this.iDv) && (e ? this.iDv.IsPause() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "暂停自定义未开放区域倒计时"); this.iDv.Pause()) : this.iDv.IsPause() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 80, "恢复自定义未开放区域倒计时"); this.iDv.Resume()))
    }
    hDv()
    {
        this.gDv();
        this.S0v();
        this.iDv && TimerSystem_1.FlowTimeTimerSystem.Has(this.iDv) && TimerSystem_1.FlowTimeTimerSystem.Remove(this.iDv);
        this.iDv = void 0;
        this.rDv = 0;
        this.tDv = void 0;
        this.Xhy = ""
    }
}
exports.UnopenedAreaCustomEffect = UnopenedAreaCustomEffect;
//# sourceMappingURL=UnopenedAreaCustomEffect.js.map
