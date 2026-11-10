"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityDangoBrawlController = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityGameplayEntitySystem_1 = require("../../../ActivityGamePlay/ActivityGameplayEntity/ActivityGameplayEntitySystem");
SplashScreenTask_1 = require("../../../SplashScreen/SplashScreenTask");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivityDangoBrawlData_1 = require("./ActivityDangoBrawlData");
ActivitySubViewDangoBrawl_1 = require("./ActivitySubViewDangoBrawl");
DangoBrawlDefine_1 = require("./DangoBrawlDefine");
DangoBrawlInterface_1 = require("./DangoBrawlInterface");
DangoBrawlMontageComponent_1 = require("./Entity/Component/DangoBrawlMontageComponent");
class ActivityDangoBrawlController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.LOe = 0;
        this.CNe = void 0;
        this.L5S = void 0;
        this.dYc = () =>
        {
            this.drv()
        };
        this.nye = () =>
        {
            this.P5S()
        };
        this.b5S = !1;
        this.D5S = !1;
        this.fQM = !0;
        this.A5S = void 0;
        this.U5S = void 0;
        this.B5S = () =>
        {
            this.A5S |= 1;
            this.x5S();
            this.U5S |= 1;
            this.k5S()
        };
        this.G5S = () =>
        {
            this.U5S |= 2;
            this.k5S()
        };
        this.oky = !1;
        this.q5S = "DangoBrawlSettle";
        this.O5S = () =>
        {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceStarted; this.O5S), ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close"; this.q5S)
        };
        this.FUM = "DangoBrawlLeaveSettle";
        this.NUM = .3;
        this.VUM = 3e3;
        this.HUM = 1500;
        this.jUM = 5;
        this._WM = new Set
    }
    get MyActivityId()
    {
        return this.LOe
    }
    get MyActivityData()
    {
        return this.CNe
    }
    OnShowActivityFirstUnlockView(e)
    {
        UiManager_1.UiManager.OpenView("ActivityUnlockTipDangoBrawlView")
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityDangoBrawlGuide"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivitySubViewDangoBrawl_1.ActivitySubViewDangoBrawl
    }
    OnCreateActivityData(e)
    {
        return this.LOe = e.s5n;
        this.CNe = new ActivityDangoBrawlData_1.ActivityDangoBrawlData;
        this.CNe.Init(e);
        this.CNe
    }
    OnGetIsOpeningActivityRelativeView()
    {
        for (const e of ["DangoBrawlMainView", "DangoBrawlRewardsView", "DangoBrawlLevelView", "DangoBrawlRoleView", "DangoBrawlRoleHandBookView", "DangoBrawlHandBookView", "DangoBrawlShopView"])
            if (UiManager_1.UiManager.IsViewOpen(e)) return !0;
        return !1
    }
    async OnOpenSubView(e; t = 0)
    {
        return "DangoBrawlMainView" === e && void 0 !== await UiManager_1.UiManager.OpenViewAsync("DangoBrawlMainView")
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetGameModeDataDone; this.dYc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopStateTipsClosed; this.B5S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.G5S)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetGameModeDataDone; this.dYc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopStateTipsClosed; this.B5S), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this.G5S)
    }
    drv()
    {
        var e = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.InstSubType;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && void 0 !== e && 58 === e && ((e = new UE.DamageConfig).EnableCompactNumberFormat = !0; e.DamageFormatType = 2, ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(e))
    }
    P5S()
    {
        if (void 0 !== this.CNe)
        {
            const t = this.L5S;
            var e;
            void 0 !== t && t.OpenViewName !== DangoBrawlDefine_1.EDangoBrawlViewName.Null && (e = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
            {
                switch (t.OpenViewName)
                {
                    case DangoBrawlDefine_1.EDangoBrawlViewName.MainView:
                        UiManager_1.UiManager.OpenView("DangoBrawlMainView");
                        break;
                    case DangoBrawlDefine_1.EDangoBrawlViewName.LevelView:
                        UiManager_1.UiManager.OpenView("DangoBrawlLevelView", Object.assign(new DangoBrawlInterface_1.DangoBrawlLevelViewOpenData,
                        {
                            LevelId: t.LevelId,
                            IsNormalMode: t.IsNormalMode,
                            IfReturnToMainView: !0
                        }));
                        break;
                    case DangoBrawlDefine_1.EDangoBrawlViewName.RoleSelectView:
                        UiManager_1.UiManager.OpenView("DangoBrawlRoleView", Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleViewOpenData,
                        {
                            LevelId: t.LevelId,
                            IfReturnToLevelView: !0
                        }));
                        break;
                    case DangoBrawlDefine_1.EDangoBrawlViewName.Null:
                }
                t.OpenViewName = DangoBrawlDefine_1.EDangoBrawlViewName.Null;
                this.L5S = void 0
            }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e))
        }
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(21615; e =>
        {
            this.Psy(e)
        }), Net_1.Net.Register(15179; e =>
        {
            this.Dsy(e)
        }), Net_1.Net.Register(22794; e =>
        {
            this.Asy(e)
        }), Net_1.Net.Register(22943; e =>
        {
            this.F5S(e)
        }), Net_1.Net.Register(15653; e =>
        {
            this.N5S(e)
        }), Net_1.Net.Register(25541; e =>
        {
            this.V5S(e)
        }), Net_1.Net.Register(16916; e =>
        {
            this.Zov(e)
        }), Net_1.Net.Register(27221; e =>
        {
            this.tnv(e)
        }), Net_1.Net.Register(16117; e =>
        {
            this.inv(e)
        }), Net_1.Net.Register(28886; e =>
        {
            this.rnv(e)
        }), Net_1.Net.Register(29648; e =>
        {
            this.onv(e)
        }), Net_1.Net.Register(24695; e =>
        {
            this.H5S(e)
        }), Net_1.Net.Register(18644; e =>
        {
            this.nnv(e)
        }), Net_1.Net.Register(21289; e =>
        {
            this.uNv(e)
        }), Net_1.Net.Register(21162; e =>
        {
            this.j5S(e)
        }), Net_1.Net.Register(29224; e =>
        {
            this.$5S(e)
        }), Net_1.Net.Register(26926; e =>
        {
            this.W5S(e)
        }), Net_1.Net.Register(26647; e =>
        {
            this.K5S(e)
        }), Net_1.Net.Register(15034; e =>
        {
            this.Q5S(e)
        })
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(21615), Net_1.Net.UnRegister(15179), Net_1.Net.UnRegister(22794), Net_1.Net.UnRegister(22943), Net_1.Net.UnRegister(15653), Net_1.Net.UnRegister(25541), Net_1.Net.UnRegister(16916), Net_1.Net.UnRegister(27221), Net_1.Net.UnRegister(16117), Net_1.Net.UnRegister(28886), Net_1.Net.UnRegister(29648), Net_1.Net.UnRegister(24695), Net_1.Net.UnRegister(18644), Net_1.Net.UnRegister(21289), Net_1.Net.UnRegister(21162), Net_1.Net.UnRegister(29224), Net_1.Net.UnRegister(26926), Net_1.Net.UnRegister(26647), Net_1.Net.UnRegister(15034)
    }
    Psy(e)
    {
        (this.CNe?.GetOutGameData())?.UpdateTaskDataList([...e.cMs])
    }
    Dsy(e)
    {
        this.CNe?.EnsureUnlockReadInitialized();
        e = (this.CNe?.GetOutGameData())?.UpdateRoleDataList([...e.C5n], !0);
        void 0 !== e && 0 < e.length && this.CNe?.OnNewRolesUnlocked(e), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    Asy(e)
    {
        this.CNe?.EnsureUnlockReadInitialized();
        e = (this.CNe?.GetOutGameData())?.UpdateItemDataList([...e.$fp], !0);
        void 0 !== e && 0 < e.length && this.CNe?.OnNewItemsUnlocked(e), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    F5S(e)
    {
        this.CNe?.EnsureUnlockReadInitialized();
        e = (this.CNe?.GetOutGameData())?.UpdateLevelDataList([...e.M3c]);
        void 0 !== e && 0 < e.length && this.CNe?.OnNewLevelsUnlocked(e), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    N5S(e)
    {
        (this.CNe?.GetOutGameData())?.UpdateSaveData(e.Uuv)
    }
    V5S(e)
    {
        (this.CNe?.GetOutGameData())?.UpdateShopCoinCost(e.idS), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    Zov(e)
    {
        ControllerHolder_1.ControllerHolder.GameModeController.AddWorldDoneBlocker(async () =>
        {
            var e = ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.WaitEntityReady();
            void 0 !== e && await e.Promise
        });
        this.CNe?.ProtoInstBaseNotify(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData();
        this.uWM();
        this.D5S = e.SZ0 === Protocol_1.Aki.Protocol.Tnv.Proto_EventSelect && void 0 !== e.mlu && 0 < e.mlu.DEs.length;
        this.X5S()
    }
    tnv(e)
    {
        this.CNe?.ProtoInstPrepareNotify(e)
    }
    inv(e)
    {
        this.CNe?.ProtoInstEventSelectNotify(e);
        this.A5S |= 2;
        this.x5S()
    }
    rnv(e)
    {
        this.CNe?.ProtoRoundSwitchNotify(e);
        this.uWM();
        this.D5S = void 0 !== e.mlu && 0 < e.mlu.DEs.length;
        this.X5S()
    }
    onv(e)
    {
        this.CNe?.ProtoCoinUpdateNotify(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated)
    }
    H5S(e)
    {
        this.CNe?.ProtoBagUpdateNotify(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData();
        this.cWM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagUpdated)
    }
    nnv(e)
    {
        this.CNe?.ProtoSettleNotify(e);
        this.CNe?.GetOutGameData()?.ClearSaveData();
        this.CNe?.GetOutGameData()?.SetIsEnterSave(!1);
        var t = this.CNe?.InstBase?.Q6n ?? 0;
        0 !== t && (this.PlaySettleLevelSequence(t, e.nD1), ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetBattleFsm()?.ChangeState(DangoBrawlDefine_1.EDangoBrawlFsmState.FinalSettle))
    }
    uNv(e)
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.OnReceiveBattleReport(e)
    }
    j5S(e)
    {
        this.CNe?.OnStartFightFighters(e.Nz0), ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.InitDango(e.Nz0)
    }
    $5S(e)
    {
        this.CNe?.OnDangoBrawlFighterAttrChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged)
    }
    W5S(e)
    {
        this.CNe?.OnDangoBrawlLoseCountChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged)
    }
    K5S(e)
    {
        this.CNe?.OnDangoBrawlItemGiveCoinNotify(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemGiveCoinNotify, e)
    }
    Q5S(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemEffectShowNotify, e)
    }
    async RequestShopRefresh()
    {
        if (!this.dWM(23068, "[商店] 上一发刷新未回，忽略本次请求")) return !1;
        var e = Protocol_1.Aki.Protocol.OY0.create();
        try
        {
            var t = await Net_1.Net.CallAsync(23068, e);
            return void 0 === t ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(t, 15810) && (this.CNe?.OnShopRefreshed(t.flu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed), !0)
        }
        finally
        {
            this._WM.delete(23068)
        }
    }
    async RequestShopLock(e, t)
    {
        if (!this.dWM(24357, "[商店] 上一发锁定未回，忽略本次请求")) return !1;
        var i = Protocol_1.Aki.Protocol.NY0.create();
        i.pz0 = e;
        i.pBs = t;
        try
        {
            var r = await Net_1.Net.CallAsync(24357, i);
            return void 0 === r ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 19957) && (this.CNe?.OnShopSlotLocked(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopLockChangedNotify, e, t), !0)
        }
        finally
        {
            this._WM.delete(24357)
        }
    }
    async RequestShopBuy(e, t, i; r = void 0; n = void 0)
    {
        let o = this.CNe.GetShopGoodsSlotIndex(e);
        if (o < 0) return !1;
        if (!this.dWM(24895, "[商店] 上一发购买未回，忽略本次点击")) return !1;
        var a = Protocol_1.Aki.Protocol.HY0.create();
        a.pz0 = e;
        a.vz0 = i;
        a.q6n = r, a.nPv.push(...n ?? []);
        try
        {
            var s = await Net_1.Net.CallAsync(24895, a);
            return void 0 === s ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(s, 25948) && (s.zby || (o = this.CNe?.OnShopBought(e, t, i, r) ?? -1, ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopBought, o, e, t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DangoBrawlShopBought"), !0)
        }
        finally
        {
            this._WM.delete(24895)
        }
    }
    async RequestShopSell(e; t = !1; i = void 0; r = !1)
    {
        if (!this.dWM(29894, "[商店] 上一发售卖未回，忽略本次请求")) return !1;
        var n = Protocol_1.Aki.Protocol.$Y0.create();
        n.dYd = e;
        n.Icv = t, void 0 !== i && n.nPv.push(...i);
        try
        {
            var o = await Net_1.Net.CallAsync(29894, n);
            return void 0 === o ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(o, 24125) && (this.CNe?.OnShopSold(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData(), r || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopSold, e), !0)
        }
        finally
        {
            this._WM.delete(29894)
        }
    }
    get ConsumeComposeFirstUnlock()
    {
        var e = this.b5S;
        return this.b5S = !1, e
    }
    async RequestShopCompose(e, t, i, r, n, o; a = void 0)
    {
        var s = !1 === this.CNe?.GetOutGameData()?.IsItemUnlocked(n);
        _ = Protocol_1.Aki.Protocol.KY0.create();
        r = (_.Sz0.push(...t); _.qpv = r; _.vz0 = o, void 0 !== a && (_.q6n = a), await Net_1.Net.CallAsync(20473, _));
        return void 0 !== r && ((_ = !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 15368)) && (this.b5S = s; this.CNe?.OnShopComposed(t, i, r.yz0, n, o, a), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopComposed, e, r.yz0, n, o, t, i)), _)
    }
    async RequestBagOperate(e)
    {
        if (!this.dWM(27984, "[协议闸门] 拒绝请求：上一发背包操作未回包")) return !1;
        var t = Protocol_1.Aki.Protocol.kY0.create();
        t.mz0.push(...e);
        try
        {
            var i;
            r = await Net_1.Net.CallAsync(27984, t);
            return void 0 === r ? !1 : ((i = !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 17507)) && ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData(), i)
        }
        finally
        {
            this._WM.delete(27984)
        }
    }
    async RequestEventRefresh(e)
    {
        var t = Protocol_1.Aki.Protocol.XY0.create();
        e = (t.Qg1 = e, await Net_1.Net.CallAsync(28024, t));
        return void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27098), !1) : void 0 !== this.CNe && (this.CNe.EventSelectServerData.UpdateSlot(e.Qg1, e.q6n) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlChooseCardRefresh, e.Qg1), !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27098)))
    }
    async RequestEventSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.zY0.create();
        t = (t.Qg1 = e, await Net_1.Net.CallAsync(19472, t));
        return void 0 !== t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 29706), !1) : void 0 !== this.CNe?.InstBase && (this.CNe.InstBase.hz0.length = 0; this.CNe.InstBase.hz0.push(...t.hz0); this.fQM = !0, ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.SetLastEventSelectIndex(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated), !0))
    }
    async RequestStartFight()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportClear();
        var e = Protocol_1.Aki.Protocol.ZY0.create();
        e = await Net_1.Net.CallAsync(26094, e);
        return void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 28659), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "团子乱斗 - 开始战斗请求成功"), !0))
    }
    async RequestFightOver(e = !1)
    {
        var t = Protocol_1.Aki.Protocol.tz0.create();
        t = (t.b8v = e, await Net_1.Net.CallAsync(28918, t));
        return void 0 !== t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 16631), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "团子乱斗 - 战斗结束请求成功"), e && ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.SetHasEnteredAdditionRound(!0), !0))
    }
    async RequestSettle()
    {
        var e = Protocol_1.Aki.Protocol.s_v.create();
        e = await Net_1.Net.CallAsync(28335, e);
        return void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 24979), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "团子乱斗 - 对局结算请求成功"), !0))
    }
    async RequestEnterInstanceDungeon(e, t; i = 0)
    {
        var r = Protocol_1.Aki.Protocol.u_v.create();
        n = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(e);
        return void 0 !== n && (n = n.InstanceId; r.e8n = e; r.Q6n = i; r.__v = t; ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.u_v = r, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(n, []))
    }
    TryLeaveIfActivityClosed()
    {
        return !(void 0 !== this.CNe && !this.CNe.CheckIfClose() || (this.RequestLeaveInstanceDungeon(), 0))
    }
    async RequestLeaveInstanceDungeon(e = new DangoBrawlDefine_1.AfterLeaveInstanceDungeonOpenViewParam)
    {
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.SetIsLeavingBattle(!0), await this.$UM(), ModelManager_1.ModelManager.DangoBrawlModel.DestroyBattleManager(), void 0 === this.CNe || this.CNe.CheckIfClose() || (this.L5S = e), await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
    }
    async RestartInstanceDungeon(e = !1)
    {
        var t;
        i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1);
        i?.SetIsLeavingBattle(!0);
        let r = !1;
        try
        {
            await this.$UM(), e ? void 0 !== (t = this.CNe?.InstBase) && (r = await this.RequestEnterInstanceDungeon(t.e8n, !1, t.Q6n)) : r = await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
        }
        finally
        {
            e = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1);
            r || i !== e || i?.SetIsLeavingBattle(!1)
        }
    }
    RequestTaskReward(t, i)
    {
        var e = Protocol_1.Aki.Protocol.wuv.create();
        e.w6n = this.LOe, e.B6n.push(...t), Net_1.Net.Call(19998, e; e =>
        {
            void 0 !== e && (this.CNe?.GetOutGameData()?.SetTaskRewardReceived(t), i?.())
        })
    }
    RequestDangoBrawlScoreReward(t)
    {
        const i = this.CNe?.GetOutGameData()?.GetCanClaimedScoreRewardList() ?? [];
        var e;
        void 0 === this.CNe || i.length <= 0 || ((e = Protocol_1.Aki.Protocol.z3y.create()).w6n = this.LOe, e.yfg.push(...i), Net_1.Net.Call(15066, e; e =>
        {
            void 0 !== e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 24133) : (this.CNe.GetOutGameData().SetScoreRewardReceived(i), t?.()))
        }))
    }
    IsThreeChooseBlocking()
    {
        return this.D5S && !this.fQM
    }
    X5S()
    {
        this.A5S = 0;
        this.U5S = 0;
        this.fQM = !this.D5S
    }
    x5S()
    {
        3 == (3 & this.A5S) && UiManager_1.UiManager.OpenView("DangoBrawlChooseCardView")
    }
    k5S()
    {
        var e = this.D5S ? 3 : 1;
        (this.U5S & e) == e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DangoBrawlRoundStartAnimDone"))
    }
    TryPlayRoleUnlockQueue()
    {
        var e;
        this.oky || void 0 !== (e = this.CNe?.GetOutGameData()?.DequeueUnlockNotifyRole()) && (this.oky = !0, UiManager_1.UiManager.OpenView("DangoBrawlRoleUnlockView", Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleUnlockViewOpenData,
        {
            RoleId: e,
            OnCloseCallback: () =>
            {
                this.oky = !1;
                this.TryPlayRoleUnlockQueue()
            }
        })))
    }
    PlaySettleLevelSequence(e, t)
    {
        var i, r;
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e);
        void 0 !== e && (e = e, t || void 0 === (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetEntity(!0)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)) || i.IsPlayingDefeat() || (i.ResetTerminalState(), i.PlayDefeat()); i = t ? e.WinFlowListName : e.LoseFlowListName; r = t ? e.WinFlowId : e.LoseFlowId; t = t ? e.WinStateId : e.LoseStateId, ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreen("Start"; this.q5S), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceStarted; this.O5S), ControllerHolder_1.ControllerHolder.FlowController.StartFlow(i, r, t), void 0 !== UiManager_1.UiManager.GetViewByName("DangoBrawlPauseView")) && TimerSystem_1.TimerSystem.Delay(() =>
        {
            UiManager_1.UiManager.CloseView("DangoBrawlPauseView")
        }, 200)
    }
    async $UM()
    {
        if (ModelManager_1.ModelManager.PlotModel.IsInPlot)
        {
            await Promise.race([ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(28, 3; this.FUM; this.NUM), TimerSystem_1.RealTimeTimerSystem.Wait(this.HUM)]), TimerSystem_1.RealTimeTimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(28; this.FUM, void 0, 0)
            }; this.VUM, void 0; this.FUM);
            const t = ModelManager_1.ModelManager.PlotModel.PlotResult.FlowIncId;
            i = new CustomPromise_1.CustomPromise;
            var e = e =>
            {
                e.FlowIncId === t && i.SetResult()
            };
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, e);
            try
            {
                ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("团子乱斗结算离场", !1), ModelManager_1.ModelManager.PlotModel.IsInPlot && 0 !== await Promise.race([i.Promise.then(() => 0), TimerSystem_1.TimerSystem.Wait(this.jUM * TimeUtil_1.TimeUtil.InverseMillisecond).then(() => 1)]) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "团子乱斗 - 等待结算剧情结束超时，直接离场")
            }
            finally
            {
                EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.PlotNetworkEnd, e) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkEnd, e)
            }
        }
    }
    RegisterTermHyperlink(e)
    {
        return ControllerHolder_1.ControllerHolder.TermExplanationController.IsUiTextRegistered(e) ? 0 : (e = {
            UiText: e,
            ViewType: 0,
            ReportType: 6
        }, ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e))
    }
    UnRegisterTermHyperlink(e)
    {
        ControllerHolder_1.ControllerHolder.TermExplanationController.IsUiTextRegistered(e) && ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(e)
    }
    dWM(e, t)
    {
        return this._WM.has(e) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, t), !1) : (this._WM.add(e), !0)
    }
    uWM()
    {
        this._WM.clear()
    }
    cWM()
    {
        this._WM.delete(27984)
    }
    get IsBagOperatePending()
    {
        return this._WM.has(27984)
    }
}
exports.ActivityDangoBrawlController = ActivityDangoBrawlController;
//# sourceMappingURL=ActivityDangoBrawlController.js.map
