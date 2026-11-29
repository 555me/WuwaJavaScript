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
        Net_1.Net.Register(28861, RoverlikeController.gCv), Net_1.Net.Register(25003, RoverlikeController.fCv), Net_1.Net.Register(27253, RoverlikeController.CCv), Net_1.Net.Register(24237, RoverlikeController.pCv), Net_1.Net.Register(16094, RoverlikeController.vCv), Net_1.Net.Register(20947, RoverlikeController.yCv), Net_1.Net.Register(15012, RoverlikeController.SCv), Net_1.Net.Register(16892, RoverlikeController.MCv), Net_1.Net.Register(19754, RoverlikeController.quS), Net_1.Net.Register(28812, RoverlikeController.ECv), Net_1.Net.Register(16945, RoverlikeController.ICv), Net_1.Net.Register(16579, RoverlikeController.TCv), Net_1.Net.Register(22547, RoverlikeController.JAv), Net_1.Net.Register(15586, RoverlikeController.KNv), Net_1.Net.Register(16394, RoverlikeController.R$v), Net_1.Net.Register(24529, RoverlikeController.gmy)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(28861), Net_1.Net.UnRegister(25003), Net_1.Net.UnRegister(27253), Net_1.Net.UnRegister(24237), Net_1.Net.UnRegister(16094), Net_1.Net.UnRegister(20947), Net_1.Net.UnRegister(15012), Net_1.Net.UnRegister(16892), Net_1.Net.UnRegister(19754), Net_1.Net.UnRegister(28812), Net_1.Net.UnRegister(16945), Net_1.Net.UnRegister(16579), Net_1.Net.UnRegister(22547), Net_1.Net.UnRegister(15586), Net_1.Net.UnRegister(16394), Net_1.Net.UnRegister(24529)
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
        this.QNv(), !0
    }
    static eky(e)
    {
        e = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetBlessRoleConfigListByUnlockInsId(e);
        if (e)
            for (const o of e) this.tky.includes(o.Id) || this.tky.push(o.Id)
    }
    static PlayMainViewUnlockFlow()
    {
        this.iky = !1;
        this.rky().finally(() =>
        {
            this.iky = !0;
            this.oky || 0 !== this.tky.length || this.nky()
        });
        this.PlayRoleUnlockQueue()
    }
    static PlayRoleUnlockQueue()
    {
        this.sky()
    }
    static sky()
    {
        var e;
        this.oky || (void 0 === (e = this.tky.shift()) ? this.iky && this.nky() : (this.oky = !0; e = {
            BlessRoleId: e,
            OnClosed: () =>
            {
                this.oky = !1;
                this.sky()
            }
        }, UiManager_1.UiManager.OpenView("RoverlikeRoleUnlockView", e)))
    }
    static async rky()
    {
        var e = [];
        for (const r of await this.hnS()) r.lvv?.CMs && e.push(r);
        if (this.aky)
        {
            var o = [];
            for (const t of e) this.hky.has(t.v9n) || (o.push(t); this.hky.add(t.v9n));
            this.lky = o
        }
        else
        {
            this.aky = !0;
            this.lky = [];
            for (const l of e) this.hky.add(l.v9n)
        }
    }
    static nky()
    {
        var e = this.lky;
        this.lky = [];
        0 === e.length ? this.ufS() : (e = {
            Loots: e,
            OnClosed: this.ufS
        }, UiManager_1.UiManager.OpenView("RoverlikeLootUnlockView", e))
    }
    static qMy()
    {
        ModelManager_1.ModelManager.RoverlikeModel.ClearInstanceData();
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        e && e.CheckIfInOpenTime() && (ModelManager_1.ModelManager.RoverlikeModel.HasNewSettle = !0), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision?.SetCameraCollisionMode(0), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.大招; this.bMe)
    }
    static fmy(e)
    {
        var o = [];
        r = e.aC1;
        if (0 < r)
        {
            r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetEffectConfig(r);
            if (!r || !r.ClientDisplay) return o
        }
        this.Cmy(o, 0, e.wry);
        this.Cmy(o, 1, e.az0);
        this.Cmy(o, 2, e.$mv);
        this.Cmy(o, 3, e.Lry / 100);
        for (const a of e.mOs ?? [])
        {
            var t = ConfigManager_1.ConfigManager.RoverlikeConfig?.GetItemConfig(a.bry);
            t && (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) ?? ""; this.Cmy(o, 4, a.Zg1, [t, a.Zg1.toString()]))
        }
        for (const _ of e.jXy ?? [])
        {
            var l = _.$Xy;
            i = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(l);
            if (i)
            {
                var n = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()).GetParamConfig().AttributeName.get(l);
                let e = "";
                e = StringUtils_1.StringUtils.IsEmpty(n) ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(i.Name) ?? "" : MultiTextLang_1.configMultiTextLang.GetLocalTextNew(n) ?? "";
                n = ModelManager_1.ModelManager.AttributeModel.GetFormatAttributeValueString(l, _.WXy, i.IsPercent);
                this.Cmy(o, 5, _.WXy, [e, n])
            }
        }
        return o
    }
    static Cmy(e, o, r, t)
    {
        var l;
        0 !== r && (l = RoverlikeDefine_1.roverlikeFloatTextKeyMap[o]; o = {
            Type: o,
            TextKey: 0 < r ? l.Increment : l.Decrements,
            TextParam: t ?? [r.toString()]
        }, e.push(o))
    }
    static pmy(e)
    {
        ModelManager_1.ModelManager.RoverlikeModel.EnqueueFloatText(e);
        this.Hqy()
    }
    static Hqy()
    {
        UiManager_1.UiManager.IsViewOpen("RoverlikeInfoTipsView") || ModelManager_1.ModelManager.RoverlikeModel.IsFloatTextEmpty || UiManager_1.UiManager.OpenView("RoverlikeInfoTipsView")
    }
    static UWa(o)
    {
        return [o.fL_.filter(e => !o.mL_.includes(e)), o.mL_.filter(e => !o.fL_.includes(e))]
    }
    static async RCv()
    {
        var e = Protocol_1.Aki.Protocol.Vdv.create();
        e = (e.w6n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData().Id, await Net_1.Net.CallAsync(23715, e));
        e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 进入下个房间失败")
    }
    static OpenRoverRogueLootViewRequest()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        o = !0 === e?.HasSaveProgress();
        e = e?.GetEquippedLootId() ?? 0;
        o = {
            IsInGame: !1,
            Loots: [...this.lnS],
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
            Loots: [...this.lnS],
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
        r && (e = r.Id, (t = Protocol_1.Aki.Protocol.jdv.create()).w6n = e, Net_1.Net.Call(19590, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17587) : this.yRv(r, e, o))
        }))
    }
    static yRv(e, o, r)
    {
        o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 17587) : (e.LevelSelectData.UpdateEntries(o.qmv ?? []), e.RefreshNewLevelUnlockRedDot(), r?.())
    }
    static RequestUnlockTalentNode(o, r)
    {
        const t = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        var e, l, i;
        !t || !(e = t.TalentTreeData.GetNodeData(o)) || !t.TalentTreeData.IsTalentCanUnlock(e) || (e = e.NextLevelId) <= 0 || (l = t.Id, (i = Protocol_1.Aki.Protocol.Qdv.create()).w6n = l; i.P4d = e, Net_1.Net.Call(21318, i; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17409) : this.MRv(t, e, o, r))
        }))
    }
    static MRv(e, o, r, t)
    {
        o.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(o.Q4n, 17409) : e.TalentTreeData.LocalUnlockNextTalentLevel(r) && t?.()
    }
    static RoverRogueStartRequest(e, o, r, t, l, i)
    {
        l = {
            Mmv: o,
            xHn: t,
            cgv: 0 < l ? [l] : [],
            wLv: r
        };
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceContinue = t;
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.dgv = l, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, [o]).then(e =>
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
        var r = Protocol_1.Aki.Protocol.wdv.create();
        r.w6n = e, Net_1.Net.Call(16495, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26558), o?.(!1)) : (this.qMy(), o?.(!0)))
        })
    }
    static RoverRogueResultRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.Pdv.create();
        t.w6n = e;
        t.r6n = o, Net_1.Net.Call(29665, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16046), r?.(!1)) : void 0 === (e = e?.Pmv) || this.wCv(e) ? r?.(!1) : (r?.(!0), UiManager_1.UiManager.OpenView("RoverlikeResultView", e)))
        })
    }
    static RoverRogueExitRequest()
    {
        this.CheckInRoverlike() ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon().then(() =>
        {
            this.qMy()
        }) : (UiManager_1.UiManager.CloseView("RoverlikeResultView"); this.qMy())
    }
    static OpenRoverlikeGeneralObtainView(e)
    {
        RoverlikeController.Yoy(e) && RoverlikeController.zoy()
    }
    static zoy()
    {
        UiManager_1.UiManager.IsViewOpen("RoverlikeGeneralObtainView") || UiManager_1.UiManager.OpenView("RoverlikeGeneralObtainView")
    }
    static Yoy(e)
    {
        var o = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        return !!o && (0 === e.Entries.length ? (Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 打开通用获得界面失败，Entries为空"), !1) : (e = {
            Entries: [...e.Entries],
            IsLose: e.IsLose
        }, o.PushObtainParam(e), !0))
    }
    static LCv(e, o)
    {
        return 0 !== e.length && (e = {
            Entries: e.map(e => new RoverlikeGainEntry_1.RoverlikeGainEntry(e)),
            IsLose: o
        }, RoverlikeController.Yoy(e))
    }
    static RoverRogueChooseDataResultRequest(o, e, r)
    {
        const t = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        var l;
        t ? ((l = Protocol_1.Aki.Protocol.Bdv.create()).RHn = o; l.w5n = e, Net_1.Net.Call(18627, l; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23445), r?.(!1)) : (t.RemoveChooseData(o), r?.(!0)))
        })) : r?.(!1)
    }
    static RoverRogueRefreshGainRequest(e, o)
    {
        const r = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        var t;
        r ? ((t = Protocol_1.Aki.Protocol.Gdv.create()).RHn = e, Net_1.Net.Call(23432, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27262), o?.(!1)) : (e.xmv && r.SetChooseData(e.xmv), o?.(!0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess")))
        })) : o?.(!1)
    }
    static RoverRogueGiveUpGainRequest(o, r)
    {
        const t = ModelManager_1.ModelManager.RoverlikeModel.ActionData;
        var e;
        t ? ((e = Protocol_1.Aki.Protocol.Odv.create()).RHn = o, Net_1.Net.Call(29295, e; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25163), r?.(!1)) : (t.RemoveChooseData(o), r?.(!0)))
        })) : r?.(!1)
    }
    static RoverRogueShopBuyRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.Ydv.create();
        t.w6n = e;
        t.Fmv = o, Net_1.Net.Call(20029, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24178), r?.(!1)) : r?.(!0))
        })
    }
    static RoverRogueShopRefreshRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.Jdv.create();
        r.w6n = e, Net_1.Net.Call(26575, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29727), o?.(void 0)) : (o?.(e.Omv ?? void 0), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("RoverRogue_RefreshSuccess")))
        })
    }
    static RoverRogueBlessGroupSelectRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol.amv.create();
        t.w6n = e;
        t.Bmv = o, Net_1.Net.Call(27385, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 25072), r?.(!1)) : r?.(!0))
        })
    }
    static RoverRogueEventSelectRequest(e, o, r)
    {
        var t = Protocol_1.Aki.Protocol._mv.create();
        t._gv = e;
        t.l4c = o, Net_1.Net.Call(27877, t; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17200), r?.(!1)) : r?.(!0))
        })
    }
    static async hnS()
    {
        var e = Protocol_1.Aki.Protocol.Cvv.create();
        e = (e.w6n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData().Id, await Net_1.Net.CallAsync(19516, e));
        return e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 18495) : (this.lnS = this._ky(e.dvv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeLootInfoUpdate)));
        this.lnS
    }
    static _ky(e)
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
            t.push(l ?? this.uky(n.Id))
        }
        return t
    }
    static uky(e)
    {
        var o = Protocol_1.Aki.Protocol.pgv.create();
        return o.h5n = Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainLootItem;
        o.v9n = e;
        o.lvv = Protocol_1.Aki.Protocol.gvv.create();
        o.lvv.CMs = !1, o
    }
    static RoverRogueLootChangeRequest(e, o)
    {
        var r = Protocol_1.Aki.Protocol.MLv.create();
        r.w6n = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController.GetCurrentActivityData().Id;
        r.vmv = e, Net_1.Net.Call(24682, r; e =>
        {
            e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26857), o?.(!1)) : o?.(!0))
        })
    }
    static GetEquippedLootLevel()
    {
        const o = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.GetEquippedLootId() ?? 0;
        return o <= 0 ? 0 : this.lnS.find(e => e.v9n === o)?.lvv?.uvv ?? 0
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
        !t || 0 === (e = Array.isArray(e) ? e : [e]).length ? r?.(!1) : ((o = Protocol_1.Aki.Protocol.jGv.create()).w6n = t.Id; o.cOl = e, Net_1.Net.Call(29016, o; e =>
        {
            if (e)
                if (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs) ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27073), r?.(!1);
                else
                {
                    for (const o of e.QGv ?? []) t.QuestData.MarkTaken(o);
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeQuestTaskUpdate), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, t.Id), r?.(!0)
                }
            else r?.(!1)
        }))
    }
    static RoleDeathStart(e)
    {
        e.GetComponent(3)?.IsRoleAndCtrlByMe && (this.v8y = !1; this.QNv(); this.XNv = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.QNv();
            ModelManager_1.ModelManager.DeadReviveModel.BlockAllInput = !1, InputDistributeController_1.InputDistributeController.RefreshInputTag();
            this.CheckInRoverlike() && this.RoleDeathEnded(e)
        }, RoverlikeDefine_1.ROVERLIKE_DEAD_ANIM_DALAY_TIME))
    }
    static QNv()
    {
        this.XNv && (TimerSystem_1.GameplayTimerSystem.Remove(this.XNv); this.XNv = void 0)
    }
    static RoleDeathEnded(e)
    {
        var o;
        this.v8y || e.GetComponent(3)?.IsRoleAndCtrlByMe && (this.v8y = !0; this.QNv(), (o = ModelManager_1.ModelManager.RoverlikeModel.ConsumeReviveTimes()) || e.DisableByKey(10), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 68, "[俯视角肉鸽] 消耗复活次数", ["ReviveTimes", ModelManager_1.ModelManager.RoverlikeModel.GetReviveTimes()], ["Result", o]), ControllerHolder_1.ControllerHolder.DeadReviveController.DoDeadFinish(o))
    }
}
exports.RoverlikeController = RoverlikeController, (_a = RoverlikeController).nye = () =>
{
    ModelManager_1.ModelManager.RoverlikeModel.NeedOpenMainView && _a.tHu()
};
RoverlikeController.tky = [];
RoverlikeController.oky = !1;
RoverlikeController.hky = new Set;
RoverlikeController.aky = !1;
RoverlikeController.lky = [];
RoverlikeController.iky = !1;
RoverlikeController.lnS = [];
RoverlikeController.ufS = () =>
{
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "RoverlikeUnlockShowEnd")
}, RoverlikeController.R$v = e =>
{
    var o = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
    o && (o.TalentTreeData.UpdateUnlockTalentIds(e.WGv ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeTalentUnlockDataUpdate))
};
RoverlikeController.gCv = e =>
{
    var o = ModelManager_1.ModelManager.RoverlikeModel;
    o.CreateInstanceData(), o.CreateActionData(), o.InstanceData.InitFromNotify(e), o.UpdateCurrency(e.E5s), ControllerHolder_1.ControllerHolder.HudUnitController.TryCreateHud(12), ControllerHolder_1.ControllerHolder.BattleViewDynamicUIController.TryCreateDynamicUI("RoverlikeBattleInfo"), ModelManager_1.ModelManager.BattleUiModel.RegisterTopPanelHook(new RoverlikeTopHudHook_1.RoverlikeTopHudHook), ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent?.CameraCollision?.SetCameraCollisionMode(1), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.大招, _a.bMe)
};
RoverlikeController.fCv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.UpdateRoomUpdateInfo(e);
    var o = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoomConfig(e.Vy_);
    e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoomTypeConfig(e.Amv);
    StringUtils_1.StringUtils.IsEmpty(o?.MusicState) ? ModelManager_1.ModelManager.RoverlikeModel.CurRoomMusicState = e?.MusicState : ModelManager_1.ModelManager.RoverlikeModel.CurRoomMusicState = o?.MusicState, TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        UiManager_1.UiManager.OpenView("RoverlikeLevelTipsView")
    }, RoverlikeDefine_1.ROVERLIKE_SUBLEVEL_CLOSE_LOADING_TIME)
};
RoverlikeController.vCv = e =>
{
    const o = e.Pmv;
    void 0 === o || _a.wCv(o) || (o._qs ? TimerSystem_1.GameplayTimerSystem.Delay(() =>
    {
        UiManager_1.UiManager.OpenView("RoverlikeResultView", o)
    }, RoverlikeDefine_1.ROVERLIKE_DEAD_ANIM_DALAY_TIME) : (ModelManager_1.ModelManager.RoverlikeModel.SaveLastPassRoleTypeId(), void 0 !== (e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.LevelSelectData) && e.IsPassed(o.r6n) || _a.eky(o.r6n), UiManager_1.UiManager.OpenView("RoverlikeResultView", o)))
};
RoverlikeController.yCv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.UpdateCurrency(e.E5s);
    var o = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.TalentTreeData.TalentPointItemId ?? 0;
    if (!(o <= 0))
        for (const r of e.E5s ?? []) r.L8n === o && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeTalentUnlockDataUpdate)
};
RoverlikeController.SCv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.InstanceData && ModelManager_1.ModelManager.RoverlikeModel.InstanceData.ApplyGainDataUpdate(e)
};
RoverlikeController.gmy = e =>
{
    e = _a.fmy(e);
    0 !== e.length && _a.pmy(e)
};
RoverlikeController.bMe = (e, o) =>
{
    o = 0 === o ? 1 : 2;
    ControllerHolder_1.ControllerHolder.InputController.InputAction(InputEnums_1.EInputAction.幻象2, o)
};
RoverlikeController.pCv = i =>
{
    var e = new AsyncTask_1.AsyncTask("RoverlikeSubLevelChangeTask", async () =>
    {
        ModelManager_1.ModelManager.SubLevelLoadingModel.ScreenEffect = 1;
        const [o, r] = RoverlikeController.UWa(i);
        if (0 === o.length && 0 === r.length) await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 3, "RoverlikeSubLevelNotify", 0), await RoverlikeController.RCv(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(18, "RoverlikeSubLevelNotify", 1);
        else
        {
            var e = Vector_1.Vector.Create(i.iPs, i.rPs, i.gqs);
            t = new UE.Rotator(0, i.fqs, 0);
            await LevelLoadingController_1.LevelLoadingController.WaitOpenLoading(18, 3, "RoverlikeSubLevelNotify", 0);
            const l = new CustomPromise_1.CustomPromise;
            ControllerHolder_1.ControllerHolder.SubLevelController.ChangeSubLevel(o, r, 0, e, t; e =>
            {
                e || Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 副本子关卡加载失败", ["unloads", o], ["newLoads", r]);
                l.SetResult(!0)
            }), await l.Promise, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 38, "[俯视角肉鸽] 副本子关卡加载", ["unloads", o], ["newLoads", r]), await RoverlikeController.RCv(), await LevelLoadingController_1.LevelLoadingController.WaitCloseLoading(18, "RoverlikeSubLevelNotify", RoverlikeDefine_1.ROVERLIKE_SUBLEVEL_CLOSE_LOADING_TIME / CommonDefine_1.MILLIONSECOND_PER_SECOND)
        }
        return !0
    });
    TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run()
};
RoverlikeController.wCv = e => 0 === e.r6n && (_a.CheckInRoverlike() && _a.RoverRogueExitRequest(), !0);
RoverlikeController.MCv = e =>
{
    e = e.Omv;
    e && !UiManager_1.UiManager.IsViewOpen("RoverlikeGameShopView") && UiManager_1.UiManager.OpenView("RoverlikeGameShopView", e)
};
RoverlikeController.quS = e =>
{
    e = e.Omv;
    e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeShopInfoUpdate, e)
};
RoverlikeController.ECv = e =>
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
        e && RoverlikeController.LCv(l.hgv, !0) && (o = !0), RoverlikeController.LCv(l.agv, !1) && (o = !0)
    }
    o && RoverlikeController.zoy()
};
RoverlikeController.ICv = e =>
{
    var o = [];
    for (const t of e.Gmv ?? [])
    {
        var r = {
            SuitId: t.Bmv ?? 0,
            BlessingIdList: t.kmv ? [...t.kmv] : []
        };
        o.push(r)
    }
    _a.OpenActionSubView(1, o)
};
RoverlikeController.CCv = e =>
{
    e.xmv && ModelManager_1.ModelManager.RoverlikeModel.ActionData && ModelManager_1.ModelManager.RoverlikeModel.ActionData.SetChooseData(e.xmv)
};
RoverlikeController.TCv = e =>
{
    e = {
        EventIncId: e._gv,
        ChoiceList: e.ugv ?? []
    };
    _a.OpenActionSubView(5, e)
};
RoverlikeController.KNv = e =>
{
    ModelManager_1.ModelManager.RoverlikeModel.UpdateReviveTimes(e.lgv, e.BLv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RoverlikeReviveTimesUpdate, e.lgv, e.BLv)
};
RoverlikeController.JAv = e =>
{
    var o = [];
    for (const r of ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetLootItemList() ?? []) o.push(r.ConfigId);
    e = {
        IsInGame: !0,
        Loots: e.ILv ?? [],
        EnableUse: e.TLv,
        EquippedLootIds: o,
        DefaultSelectedLootId: o.at(0)
    };
    UiManager_1.UiManager.OpenView("RoverlikeLootView", e)
};
RoverlikeController.XNv = void 0;
RoverlikeController.v8y = !1;
RoverlikeController.UQe = e =>
{
    _a.CheckInRoverlike() && e.GetComponent(3)?.IsRoleAndCtrlByMe && (_a.v8y = !1, e.HasDisableKey(10) && e.EnableByKey(10); e = e.GetComponent(234)) && e.AddBuff(REVIVE_EFFECT_BUFF_ID,
    {
        InstigatorId: e.CreatureDataId,
        Reason: "Roverlike角色复活效果"
    })
};
//# sourceMappingURL=RoverlikeController.js.map
