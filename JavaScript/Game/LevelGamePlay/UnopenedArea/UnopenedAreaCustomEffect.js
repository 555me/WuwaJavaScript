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
        this.pMv = void 0;
        this.lkv = "";
        this.vMv = void 0;
        this.yMv = 0;
        this.SMv = !1;
        this.MMv = [];
        this.Fdv = !1;
        this.Oul = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "监听到传送Loading打开, 结束自定义未开放区域效果");
            this.TMv()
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
                t = this.EMv(t, e);
                if (t) return t
            }
            t = ConfigManager_1.ConfigManager.AreaConfig.GetParentAreaId(e);
            if (t === e || t <= 0) break;
            e = t
        }
    }
    SetBorderConfig(e)
    {
        this.pMv = e
    }
    OnEnter()
    {
        return Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "--------进入了未开放区域(自定义未开放区域效果)--------");
        this.IMv(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul), !0
    }
    OnExit()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "- - - - 离开了未开放区域(自定义未开放区域效果)- - - - ");
        this.TMv(), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TeleportOpenLoadingEnd; this.Oul)
    }
    Tick(e)
    {
        this.pMv && this.Mfp(e)
    }
    OnChangeRole(e, t)
    {
        this.SMv && t?.Valid && this.RMv(t);
        this.SMv && e?.Valid && this.LMv(e)
    }
    Clear()
    {
        this.TMv()
    }
    EMv(t, i)
    {
        var e = OutAreaBorderConfigById_1.configOutAreaBorderConfigById.GetConfig(t);
        if (e)
            if (e.Data) try
            {
                var r = JSON.parse(e.Data);
                return this.lkv = `OutAreaBorderConfig_${t}_TipText`, r
            }
        catch (e)
        {
            e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Map", 79, "未开放区域配置JSON解析失败", e, ["Error", e.message], ["ConfigId", t], ["AreaId", i]) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 79, "未开放区域配置JSON解析失败", ["Error", e], ["ConfigId", t], ["AreaId", i])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("TeleportMisc", 79, "未开放区域效果配置查询失败: Data为空", ["ConfigId", t], ["AreaId", i]);
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 79, "未开放区域效果配置查询失败: 未找到配置", ["ConfigId", t], ["AreaId", i])
    }
    IMv()
    {
        var e = this.pMv;
        e?.Type === ICommon_1.EOutAreaBorderType.TeleportTimer ? this.wMv(e) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Map", 79, "未知的未开放区域效果类型", ["Type", e?.Type])
    }
    wMv(e)
    {
        this.ove();
        var t = e.OutAreaBorderTime;
        0 < t ? (this.yMv = t; this.Vdv(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.yMv), Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "开启自定义未开放区域倒计时", ["Time", t]); this.vMv = TimerSystem_1.FlowTimeTimerSystem.Delay(() =>
        {
            this.bMv()
        }, t * MathUtils_1.MathUtils.SecondToMillisecond)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "自定义未开放区域无倒计时，直接传送"); this.PMv())
    }
    Vdv(e)
    {
        var e = e.OutAreaBorderTipOption;
        e && e.Type === ICommon_1.EOutAreaBorderTipType.DownTimeTextTip && !this.Fdv && (e = {
            TidCountDownTip: this.lkv
        }, UiManager_1.UiManager.OpenView("UnOpenedAreaCountDownFloatTips", e); this.Fdv = !0)
    }
    Ndv()
    {
        this.Fdv && (UiManager_1.UiManager.CloseView("UnOpenedAreaCountDownFloatTips"); this.Fdv = !1)
    }
    Mfp(e)
    {
        ModelManager_1.ModelManager.TeleportModel.IsTeleport || ModelManager_1.ModelManager.PlotModel.IsInPlot ? this.AMv(!0) : (this.AMv(!1), 0 < this.yMv && (this.yMv -= e * MathUtils_1.MathUtils.MillisecondToSecond, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.yMv)))
    }
    bMv()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "自定义未开放区域倒计时结束，开始传送");
        this.Fdv && (this.Fdv = !1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate, 0);
        this.PMv();
        this.vMv = void 0
    }
    PMv()
    {
        var e, t;
        ModelManager_1.ModelManager.SceneTeamModel.IsAllDid() || (e = Protocol_1.Aki.Protocol.ECs.create(), (t = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)) && t.Info?.Name !== UiModel_1.UiModel.MainViewName ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "未开放区域传送: Normal层有非主界面UI显示, 使用默认过渡效果", ["TopViewName", t.Info?.Name]) : this.pMv && (e.p70 = this.pMv.TeleportTransitionConfigId), Net_1.Net.Call(16437, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.Proto_ErrPlayerIsTeleportCanNotDoTeleport && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26433)
        }))
    }
    ove()
    {
        var e = this.pMv?.OutAreaBorderEffectOption;
        if (e && e.Type === ICommon_1.EOutAreaBorderEffectType.BuffId)
        {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity;
            if (t?.Valid)
            {
                var i = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(t.Id);
                r = t.GetComponent(189);
                if (r && i)
                {
                    this.MMv = [];
                    for (const o of e.BuffIdList) r.AddBuff(o,
                    {
                        InstigatorId: i,
                        Reason: "UnOpenedAreaBorderEffect"
                    });
                    this.MMv.push(o);
                    this.SMv = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "添加未开放区域buff特效", ["BuffIds";
this.MMv])
                }
            }
        }
    }
    UMv()
    {
        if (this.SMv)
        {
            var e = (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)?.GetComponent(189);
            if (e)
                for (const t of this.MMv) e.RemoveBuff(t, -1, "UnOpenedAreaBorderEffect_Exit");
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "移除未开放区域buff特效", ["BuffIds";
this.MMv]);
            this.MMv = [];
            this.SMv = !1
        }
    }
    RMv(e)
    {
        var t = e.Entity?.GetComponent(189);
        if (t)
            for (const i of this.MMv) t.RemoveBuff(i, -1, "UnOpenedAreaBorderEffect_RoleChange")
    }
    LMv(e)
    {
        e = e.Entity;
        if (e?.Valid)
        {
            var t = ModelManager_1.ModelManager.CreatureModel.GetCreatureDataId(e.Id);
            i = e.GetComponent(189);
            if (i && t)
                for (const r of this.MMv) i.AddBuff(r,
                {
                    InstigatorId: t,
                    Reason: "UnOpenedAreaBorderEffect_RoleChange"
                })
        }
    }
    AMv(e)
    {
        this.vMv && TimerSystem_1.FlowTimeTimerSystem.Has(this.vMv) && (e ? this.vMv.IsPause() || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "暂停自定义未开放区域倒计时"); this.vMv.Pause()) : this.vMv.IsPause() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Map", 79, "恢复自定义未开放区域倒计时"); this.vMv.Resume()))
    }
    TMv()
    {
        this.UMv();
        this.Ndv();
        this.vMv && TimerSystem_1.FlowTimeTimerSystem.Has(this.vMv) && TimerSystem_1.FlowTimeTimerSystem.Remove(this.vMv);
        this.vMv = void 0;
        this.yMv = 0;
        this.pMv = void 0;
        this.lkv = ""
    }
}
exports.UnopenedAreaCustomEffect = UnopenedAreaCustomEffect;
//# sourceMappingURL=UnopenedAreaCustomEffect.js.map
