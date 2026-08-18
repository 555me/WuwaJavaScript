"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeController = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
CommonDefine_1 = require("../../../../../Core/Define/CommonDefine");
MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
InputEnums_1 = require("../../../../Input/InputEnums");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiControllerBase_1 = require("../../../../Ui/Base/UiControllerBase");
InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine");
UiManager_1 = require("../../../../Ui/UiManager");
AsyncTask_1 = require("../../../../World/Task/AsyncTask");
TaskSystem_1 = require("../../../../World/Task/TaskSystem");
LevelLoadingController_1 = require("../../../LevelLoading/LevelLoadingController");
SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask");
ActivityControllerHolder_1 = require("../../ActivityControllerHolder");
RoverlikeGainEntry_1 = require("./Data/RoverlikeGainEntry");
RoverlikeDefine_1 = require("./RoverlikeDefine");
RoverlikeTopHudHook_1 = require("./View/InGame/RoverlikeTopHudHook");
REVIVE_EFFECT_BUFF_ID = 1502000501;
class RoverlikeController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(18716, RoverlikeController.vcv), Net_1.Net.Register(18979, RoverlikeController.ycv), Net_1.Net.Register(29555, RoverlikeController.Scv), Net_1.Net.Register(19828, RoverlikeController.Mcv), Net_1.Net.Register(20100, RoverlikeController.Ecv), Net_1.Net.Register(19107, RoverlikeController.Icv), Net_1.Net.Register(25908, RoverlikeController.Tcv), Net_1.Net.Register(16063, RoverlikeController.Rcv), Net_1.Net.Register(29097, RoverlikeController.upy), Net_1.Net.Register(29763, RoverlikeController.Lcv), Net_1.Net.Register(29995, RoverlikeController.wcv), Net_1.Net.Register(24036, RoverlikeController.bcv), Net_1.Net.Register(23883, RoverlikeController.uRv), Net_1.Net.Register(27865, RoverlikeController.LUv), Net_1.Net.Register(18878, RoverlikeController.kqv), Net_1.Net.Register(29857, RoverlikeController.l$v)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(18716), Net_1.Net.UnRegister(18979), Net_1.Net.UnRegister(29555), Net_1.Net.UnRegister(19828), Net_1.Net.UnRegister(20100), Net_1.Net.UnRegister(19107), Net_1.Net.UnRegister(25908), Net_1.Net.UnRegister(16063), Net_1.Net.UnRegister(29097), Net_1.Net.UnRegister(29763), Net_1.Net.UnRegister(29995), Net_1.Net.UnRegister(24036), Net_1.Net.UnRegister(23883), Net_1.Net.UnRegister(27865), Net_1.Net.UnRegister(18878), Net_1.Net.UnRegister(29857)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye)
    }
    static OnPreload()
    {
        this.CheckInRoverlike() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRevive, RoverlikeController.UQe)
    }
    static OnLeaveLevel()
    {
        return EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnRevive, RoverlikeController.UQe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRevive, RoverlikeController.UQe);
        this.wUv(), !0
    }
    static xoy(e)
    {
        e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigListByUnlockInsId(e);
        if (e)
            for (const o of e) this.koy.includes(o.Id) || this.koy.push(o.Id)
    }
    static PlayMainViewUnlockFlow()
    {
        this.Goy = !1;
        this.qoy().finally(() =>
        {
            this.Goy = !0;
            this.Ooy || 0 !== this.koy.length || this.Foy()
        });
        this.PlayRoleUnlockQueue()
    }
    static PlayRoleUnlockQueue()
    {
        this.Noy()
    }
    static Noy()
    {
        var e;
        this.Ooy || (void 0 === (e = this.koy.shift()) ? this.Goy && this.Foy() : (this.Ooy = !0; e = {
            BlessRoleId: e,
            OnClosed: () =>
            {
                this.Ooy = !1;
                this.Noy()
            }
        }, UiManager_1.UiManager.OpenView("RoverlikeRoleUnlockView", e)))
    }
    static async qoy()
    {
        var e = [];
        for (const r of await this.TCy()) r.Zmv?.CMs && e.push(r);
        if (this.Voy)
        {
            var o = [];
            for (const t of e) this.Hoy.has(t.v9n) || (o.push(t); this.Hoy.add(t.v9n));
            this.joy = o
        }
        else
        {
            this.Voy = !0;
            this.joy = [];
            for (const l of e) this.Hoy.add(l.v9n)
        }
    }
    static Foy()
    {
        var e = this.joy;
        this.joy = [];
        0 === e.length ? this.f0y() : (e = {
            Loots: e,
            OnClosed: this.f0y
        }, UiManager_1.UiManager.OpenView("RoverlikeLootUnlockView", e))
    }
    static HYv()
    {
        ModelManager_1.ModelManager.RoverlikeModel.ClearInstanceData();
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        e && e.CheckIfInOpenTime() && (ModelManager_1.ModelManager.RoverlikeModel.HasNewSettle = !0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision?.SetCameraCollisionMode(0), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.大招; this.bMe)
    }
    static _$v(e)
    {
        var o = [];
        r = e.aC1;
        if (0 < r)
        {
            r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetEffectConfig(r);
            if (!r || !r.ClientDisplay) return o
        }
        this.u$v(o, 0, e.PVv);
        this.u$v(o, 1, e.AVv);
        this.u$v(o, 2, e.C_v);
        this.u$v(o, 3, e.UVv / 100);
        for (const a of e.mOs ?? [])
        {
            var t = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetItemConfig(a.DVv);
            t && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? ""; this.u$v(o, 4, a.Zg1, [t, a.Zg1.toString()]))
        }
        for (const _ of e.zdy ?? [])
        {
            var l = _.Jdy;
            i = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(l);
            if (i)
            {
                var n = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()).GetParamConfig().AttributeName.get(l);
                let e = "";
                e = StringUtils_1.StringUtils.IsEmpty(n) ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name) ?? "" : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n) ?? "";
                n = ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(l, _.Zdy, i.IsPercent);
                this.u$v(o, 5, _.Zdy, [e, n])
            }
        }
        return o
    }
    static u$v(e, o, r, t)
    {
        var l;
        0 !== r && (l = RoverlikeDefine_1.roverlikeFloatTextKeyMap[o]; o = {
            Type: o,
            TextKey: 0 < r ? l.Increment : l.Decrements,
            TextParam: t ?? [r.toString()]
        }, e.push(o))
    }
    static c$v(e)
    {
        ModelManager_1.ModelManager.RoverlikeModel.EnqueueFloatText(e);
        this.Lsy()
    }
    static Lsy()
    {
        UiManager_1.UiManager.IsViewOpen("RoverlikeInfoTipsView") || ModelManager_1.ModelManager.RoverlikeModel.IsFloatTextEmpty || UiManager_1.UiManager.OpenView("RoverlikeInfoTipsView")
    }
    static UWa(o)
    {
        return [o.fL_.filter(e => !o.mL_.includes(e)), o.mL_.filter(e => !o.fL_.includes(e))]
    }
    static async Pcv()
    {
        var e = Protocol_1.Aki.Protocol.d1v.create();
        e = (e.w6n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData().Id, await Net_1.Net.CallAsync(28872, e));
        e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 进入下个房间失败")
    }
    static OpenRoverRogueLootViewRequest()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        o = !0 === e?.HasSaveProgress();
        e = e?.GetEquippedLootId() ?? 0;
        o = {
            IsInGame: !1,
            Loots: [...this.RCy],
            EnableUse: !o,
            EquippedLootIds: 0 < e ? [e] : []
        };
        UiManager_1.UiManager.OpenView("RoverlikeLootView", o)
    }
    static OpenRoverRogueLootSelectView(e, o)
    {
        var r = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.GetEquippedLootId() ?? 0;
        r = {
            IsInGame: !1,
            Loots: [...this.RCy],
            EnableUse: !0,
            EquippedLootIds: 0 < r ? [r] : [],
            DefaultSelectedLootId: e,
            OnConfirmSelect: o
        };
        UiManager_1.UiManager.OpenView("RoverlikeLootView", r)
    }
    static OpenGameInfoView(e)
    {
        UiManager_1.UiManager.OpenView("RoverlikeDetailView", e)
    }
    static tHu()
    {
        var e = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
        {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData();
            e ? UiManager_1.UiManager.OpenView("RoverlikeMainView", e) : ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask()
        });
        ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e)
    }
    static RequestInsList(o)
    {
        const r = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        var e, t;
        r && (e = r.Id, (t = Protocol_1.Aki.Protocol.g1v.create()).w6n = e, Net_1.Net.Call(22795, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 22788) : this.Lyv(r, e, o))
        }))
    }
    static Lyv(e, o, r)
    {
        o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 22788) : (e.LevelSelectData.UpdateEntries(o.__v ?? []), e.RefreshNewLevelUnlockRedDot(), r?.())
    }
    static RequestUnlockTalentNode(o, r)
    {
        const t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        var e, l, i;
        !t || !(e = t.TalentTreeData.GetNodeData(o)) || !t.TalentTreeData.IsTalentCanUnlock(e) || (e = e.NextLevelId) <= 0 || (l = t.Id, (i = Protocol_1.Aki.Protocol.v1v.create()).w6n = l; i.P4d = e, Net_1.Net.Call(24751, i; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26751) : this.byv(t, e, o, r))
        }))
    }
    static byv(e, o, r, t)
    {
        o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 26751) : e.TalentTreeData.LocalUnlockNextTalentLevel(r) && t?.()
    }
    static RoverRogueStartRequest(e, o, r, t, l, i)
    {
        l = {
            K1v: o,
            xHn: t,
            q_v: 0 < l ? [l] : [],
            Ppv: r
        };
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = t;
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.O_v = l, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, [o]).then(e =>
        {
            i?.(e)
        })
    }
    static RoverRogueReChallengeRequest(e, o)
    {
        var r = ModelManager_1.ModelManager.RoverlikeModel.GetMainRoleId();
        this.RoverRogueStartRequest(e, r, 0, !0, 0, o)
    }
    static RoverRogueQuitRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.Zlv.create();
        r.w6n = e, Net_1.Net.Call(23816, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20429), o?.(!1)) : (this.HYv(), o?.(!0)))
        })
    }
    static RoverRogueResultRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.t1v.create();
        t.w6n = e;
        t.r6n = o, Net_1.Net.Call(28291, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29622), r?.(!1)) : void 0 === (e = e?.i_v) || this.Acv(e) ? r?.(!1) : (r?.(!0), UiManager_1.UiManager.OpenView("RoverlikeResultView", e)))
        })
    }
    static RoverRogueExitRequest()
    {
        this.CheckInRoverlike() ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().then(() =>
        {
            this.HYv()
        }) : (UiManager_1.UiManager.CloseView("RoverlikeResultView"); this.HYv())
    }
    static OpenRoverlikeGeneralObtainView(e)
    {
        RoverlikeController.A8v(e) && RoverlikeController.U8v()
    }
    static U8v()
    {
        UiManager_1.UiManager.IsViewOpen("RoverlikeGeneralObtainView") || UiManager_1.UiManager.OpenView("RoverlikeGeneralObtainView")
    }
    static A8v(e)
    {
        var o = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        return !!o && (0 === e.Entries.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 打开通用获得界面失败，Entries为空"), !1) : (e = {
            Entries: [...e.Entries],
            IsLose: e.IsLose
        }, o.PushObtainParam(e), !0))
    }
    static Ucv(e, o)
    {
        return 0 !== e.length && (e = {
            Entries: e.map(e => new RoverlikeGainEntry_1.RoverlikeGainEntry(e)),
            IsLose: o
        }, RoverlikeController.A8v(e))
    }
    static RoverRogueChooseDataResultRequest(o, e, r)
    {
        const t = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        var l;
        t ? ((l = Protocol_1.Aki.Protocol.s1v.create()).RHn = o; l.w5n = e, Net_1.Net.Call(15986, l; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24222), r?.(!1)) : (t.RemoveChooseData(o), r?.(!0)))
        })) : r?.(!1)
    }
    static RoverRogueRefreshGainRequest(e, o)
    {
        const r = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        var t;
        r ? ((t = Protocol_1.Aki.Protocol.h1v.create()).RHn = e, Net_1.Net.Call(16676, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24864), o?.(!1)) : (e.s_v && r.SetChooseData(e.s_v), o?.(!0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess")))
        })) : o?.(!1)
    }
    static RoverRogueGiveUpGainRequest(o, r)
    {
        const t = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        var e;
        t ? ((e = Protocol_1.Aki.Protocol._1v.create()).RHn = o, Net_1.Net.Call(27925, e; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20448), r?.(!1)) : (t.RemoveChooseData(o), r?.(!0)))
        })) : r?.(!1)
    }
    static RoverRogueShopBuyRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.S1v.create();
        t.w6n = e;
        t.c_v = o, Net_1.Net.Call(22280, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18236), r?.(!1)) : r?.(!0))
        })
    }
    static RoverRogueShopRefreshRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.E1v.create();
        r.w6n = e, Net_1.Net.Call(25213, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25301), o?.(void 0)) : (o?.(e.u_v ?? void 0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess")))
        })
    }
    static RoverRogueBlessGroupSelectRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.U1v.create();
        t.w6n = e;
        t.a_v = o, Net_1.Net.Call(16446, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26077), r?.(!1)) : r?.(!0))
        })
    }
    static RoverRogueEventSelectRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.B1v.create();
        t.k_v = e;
        t.l4c = o, Net_1.Net.Call(15713, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 20177), r?.(!1)) : r?.(!0))
        })
    }
    static async TCy()
    {
        var e = Protocol_1.Aki.Protocol.agv.create();
        e = (e.w6n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData().Id, await Net_1.Net.CallAsync(28500, e));
        return e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29469) : (this.RCy = this.$oy(e.rgv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeLootInfoUpdate)));
        this.RCy
    }
    static $oy(e)
    {
        var o = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.Id ?? 0;
        o = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetLootConfigListByActivityId(o) ?? [];
        if (0 === o.length) return e.slice();
        var r = new Map;
        for (const i of e) r.set(i.v9n, i);
        var t = [];
        for (const n of o)
        {
            var l = r.get(n.Id);
            t.push(l ?? this.Woy(n.Id))
        }
        return t
    }
    static Woy(e)
    {
        var o = Protocol_1.Aki.Protocol.j_v.create();
        return o.h5n = Protocol_1.Aki.Protocol.F_v.Proto_RoverRogueGainLootItem;
        o.v9n = e;
        o.Zmv = Protocol_1.Aki.Protocol.ngv.create();
        o.Zmv.CMs = !1, o
    }
    static RoverRogueLootChangeRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.Ipv.create();
        r.w6n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData().Id;
        r.j1v = e, Net_1.Net.Call(18006, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24429), o?.(!1)) : o?.(!0))
        })
    }
    static GetEquippedLootLevel()
    {
        const o = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.GetEquippedLootId() ?? 0;
        return o <= 0 ? 0 : this.RCy.find(e => e.v9n === o)?.Zmv?.tgv ?? 0
    }
    static RoverRogueOutGameLootChangeRequest(r, t, l)
    {
        this.RoverRogueLootChangeRequest(r; e =>
        {
            var o;
            e && ((o = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.SetEquippedLoot(r), o?.LevelSelectData) && (o.LevelSelectData.SelectedLootLv = t), l?.(e)
        })
    }
    static UpdateActionSubView(e)
    {
        var o = ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager;
        o ? (o = o.GetSubViewByIncId(e)) ? o.OnRefreshSubView() : Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] ActionSubView不存在", ["IncId", e]) : Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] ActionSubViewManager不存在")
    }
    static OpenActionSubView(e, o)
    {
        var r = ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager;
        return !r || r.IsDisposed ? (Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] ActionSubViewManager不存在"), -1) : (r.HostReady || (UiManager_1.UiManager.GetViewByName("RoverlikeGeneralActionView") ? UiManager_1.UiManager.CloseAndOpenView("RoverlikeGeneralActionView", "RoverlikeGeneralActionView") : UiManager_1.UiManager.OpenView("RoverlikeGeneralActionView")), r.AddSubView(e, o))
    }
    static FinishActionSubView(e)
    {
        ModelManager_1.ModelManager.RoverlikeModel.ActionSubViewManager?.FinishSubView(e)
    }
    static CheckInRoverlike()
    {
        var e;
        return !!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(); 59 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e)?.InstSubType)
    }
    static RequestTaskRewardTake(e, r)
    {
        const t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        var o;
        !t || 0 === (e = Array.isArray(e) ? e : [e]).length ? r?.(!1) : ((o = Protocol_1.Aki.Protocol.tPv.create()).w6n = t.Id; o.cOl = e, Net_1.Net.Call(18223, o; e =>
        {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25365), r?.(!1);
                else
                {
                    for (const o of e.nPv ?? []) t.QuestData.MarkTaken(o);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeQuestTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id), r?.(!0)
                }
            else r?.(!1)
        }))
    }
    static RoleDeathStart(e)
    {
        e.GetComponent(3)?.IsRoleAndCtrlByMe && (this.cuy = !1; this.wUv(); this.bUv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.wUv();
            ModelManager_1.ModelManager.DeadReviveModel.BlockAllInput = !1, InputDistributeController_1.InputDistributeController.RefreshInputTag();
            this.CheckInRoverlike() && this.RoleDeathEnded(e)
        }, RoverlikeDefine_1.ROVERLIKE_DEAD_ANIM_DALAY_TIME))
    }
    static wUv()
    {
        this.bUv && (TimerSystem_1.GameplayTimerSystem.Remove(this.bUv); this.bUv = void 0)
    }
    static RoleDeathEnded(e)
    {
        var o;
        this.cuy || e.GetComponent(3)?.IsRoleAndCtrlByMe && (this.cuy = !0; this.wUv(), (o = ModelManager_1.ModelManager.RoverlikeModel.ConsumeReviveTimes()) || e.DisableByKey(10), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 68, "[俯视角肉鸽] 消耗复活次数", ["ReviveTimes", ModelManager_1.ModelManager.RoverlikeModel.GetReviveTimes()], ["Result", o]), ControllerHolder_1.ControllerHolder.DeadReviveController.DoDeadFinish(o))
    }
}
exports.RoverlikeController = RoverlikeController, (_a = RoverlikeController).nye = () =>
{
    ModelManager_1.ModelManager.RoverlikeModel.NeedOpenMainView && _a.tHu()
};
RoverlikeController.koy = [];
RoverlikeController.Ooy = !1;
RoverlikeController.Hoy = new Set;
RoverlikeController.Voy = !1;
RoverlikeController.joy = [];
RoverlikeController.Goy = !1;
RoverlikeController.RCy = [];
RoverlikeController.f0y = () =>
{
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeUnlockShowEnd")
};
RoverlikeController.kqv = e =>
{
    var o = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
    o && (o.TalentTreeData.UpdateUnlockTalentIds(e.rPv ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeTalentUnlockDataUpdate))
};
RoverlikeController.vcv = e =>
{
    var o = ModelManager_1.ModelManager.RoverlikeModel;
    o.CreateInstanceData(), o.CreateActionData(), o.InstanceData.InitFromNotify(e), o.UpdateCurrency(e.E5s), ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(12), ControllerHolder_1.ControllerHolder.BattleViewDynamicUIController.TryCreateDynamicUI("RoverlikeBattleInfo"), ModelManager_1.ModelManager.BattleUiModel.RegisterTopPanelHook(new RoverlikeTopHudHook_1.RoverlikeTopHudHook), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision?.SetCameraCollisionMode(1), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.大招, _a.bMe)
};
RoverlikeController.ycv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.UpdateRoomUpdateInfo(e);
    var o = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoomConfig(e.Vy_);
    e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoomTypeConfig(e.r_v);
    StringUtils_1.StringUtils.IsEmpty(o?.MusicState) ? ModelManager_1.ModelManager.RoverlikeModel.CurRoomMusicState = e?.MusicState : ModelManager_1.ModelManager.RoverlikeModel.CurRoomMusicState = o?.MusicState, TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        UiManager_1.UiManager.OpenView("RoverlikeLevelTipsView")
    }, RoverlikeDefine_1.ROVERLIKE_SUBLEVEL_CLOSE_LOADING_TIME)
};
RoverlikeController.Ecv = e =>
{
    const o = e.i_v;
    void 0 === o || _a.Acv(o) || (o._qs ? TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        UiManager_1.UiManager.OpenView("RoverlikeResultView", o)
    }, RoverlikeDefine_1.ROVERLIKE_DEAD_ANIM_DALAY_TIME) : (ModelManager_1.ModelManager.RoverlikeModel.SaveLastPassRoleTypeId(), void 0 !== (e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.LevelSelectData) && e.IsPassed(o.r6n) || _a.xoy(o.r6n), UiManager_1.UiManager.OpenView("RoverlikeResultView", o)))
};
RoverlikeController.Icv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.UpdateCurrency(e.E5s);
    var o = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.TalentTreeData.TalentPointItemId ?? 0;
    if (!(o <= 0))
        for (const r of e.E5s ?? []) r.L8n === o && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeTalentUnlockDataUpdate)
};
RoverlikeController.Tcv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.InstanceData && ModelManager_1.ModelManager.RoverlikeModel.InstanceData.ApplyGainDataUpdate(e)
}, RoverlikeController.l$v = e =>
{
    e = _a._$v(e);
    0 !== e.length && _a.c$v(e)
};
RoverlikeController.bMe = (e, o) =>
{
    o = 0 === o ? 1 : 2;
    ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.幻象2, o)
};
RoverlikeController.Mcv = i =>
{
    var e = new AsyncTask_1.AsyncTask("RoverlikeSubLevelChangeTask", async () =>
    {
        ModelManager_1.ModelManager.SubLevelLoadingModel.ScreenEffect = 1;
        const [o, r] = RoverlikeController.UWa(i);
        if (0 === o.length && 0 === r.length) await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 3, "RoverlikeSubLevelNotify"), await RoverlikeController.Pcv(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(18, "RoverlikeSubLevelNotify", 1);
        else
        {
            var e = Vector_1.Vector.Create(i.iPs, i.rPs, i.gqs);
            t = new UE.Rotator(0, i.fqs, 0);
            await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 3, "RoverlikeSubLevelNotify");
            const l = new CustomPromise_1.CustomPromise;
            ControllerHolder_1.ControllerHolder.SubLevelController.ChangeSubLevel(o, r, 0, e, t; e =>
            {
                e || Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 副本子关卡加载失败", ["unloads", o], ["newLoads", r]);
                l.SetResult(!0)
            }), await l.Promise, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 38, "[俯视角肉鸽] 副本子关卡加载", ["unloads", o], ["newLoads", r]), await RoverlikeController.Pcv(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(18, "RoverlikeSubLevelNotify", RoverlikeDefine_1.ROVERLIKE_SUBLEVEL_CLOSE_LOADING_TIME / CommonDefine_1.MILLIONSECOND_PER_SECOND)
        }
        return !0
    });
    TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run()
};
RoverlikeController.Acv = e => 0 === e.r6n && (_a.CheckInRoverlike() && _a.RoverRogueExitRequest(), !0);
RoverlikeController.Rcv = e =>
{
    e = e.u_v;
    e && !UiManager_1.UiManager.IsViewOpen("RoverlikeGameShopView") && UiManager_1.UiManager.OpenView("RoverlikeGameShopView", e)
};
RoverlikeController.upy = e =>
{
    e = e.u_v;
    e && UiManager_1.UiManager.IsViewOpen("RoverlikeGameShopView") && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeShopInfoUpdate, e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess"))
};
RoverlikeController.Lcv = e =>
{
    let o = !1;
    for (const l of e.R5n)
    {
        var r = l.aC1;
        let e = !0;
        if (0 < r)
        {
            r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetEffectConfig(r);
            if (!r || !r.ClientDisplay) continue;
            var r = r.Type;
            t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig();
            t && (e = !t.IgnoreLoseEffectType.includes(r))
        }
        e && RoverlikeController.Ucv(l.x_v, !0) && (o = !0), RoverlikeController.Ucv(l.D_v, !1) && (o = !0)
    }
    o && RoverlikeController.U8v()
};
RoverlikeController.wcv = e =>
{
    var o = [];
    for (const t of e.l_v ?? [])
    {
        var r = {
            SuitId: t.a_v ?? 0,
            BlessingIdList: t.h_v ? [...t.h_v] : []
        };
        o.push(r)
    }
    _a.OpenActionSubView(1, o)
};
RoverlikeController.Scv = e =>
{
    e.s_v && ModelManager_1.ModelManager.RoverlikeModel.ActionData && ModelManager_1.ModelManager.RoverlikeModel.ActionData.SetChooseData(e.s_v)
};
RoverlikeController.bcv = e =>
{
    e = {
        EventIncId: e.k_v,
        ChoiceList: e.G_v ?? []
    };
    _a.OpenActionSubView(5, e)
};
RoverlikeController.LUv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.UpdateReviveTimes(e.B_v, e.gyv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate, e.B_v, e.gyv)
};
RoverlikeController.uRv = e =>
{
    var o = [];
    for (const r of ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetLootItemList() ?? []) o.push(r.ConfigId);
    e = {
        IsInGame: !0,
        Loots: e.Rpv ?? [],
        EnableUse: e.Lpv,
        EquippedLootIds: o,
        DefaultSelectedLootId: o.at(0)
    };
    UiManager_1.UiManager.OpenView("RoverlikeLootView", e)
};
RoverlikeController.bUv = void 0;
RoverlikeController.cuy = !1;
RoverlikeController.UQe = e =>
{
    _a.CheckInRoverlike() && e.GetComponent(3)?.IsRoleAndCtrlByMe && (_a.cuy = !1, e.HasDisableKey(10) && e.EnableByKey(10); e = e.GetComponent(227)) && e.AddBuff(REVIVE_EFFECT_BUFF_ID,
    {
        InstigatorId: e.CreatureDataId,
        Reason: "Roverlike角色复活效果"
    })
};
//# sourceMappingURL=RoverlikeController.js.map
