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
        this.tLS = void 0;
        this.dYc = () =>
        {
            this.drv()
        };
        this.nye = () =>
        {
            this.iLS()
        };
        this.rLS = !1;
        this.oLS = !1;
        this.fPM = !0;
        this.nLS = void 0;
        this.sLS = void 0;
        this.aLS = () =>
        {
            this.nLS |= 1;
            this.hLS();
            this.sLS |= 1;
            this.lLS()
        };
        this._LS = () =>
        {
            this.sLS |= 2;
            this.lLS()
        };
        this.JLy = !1;
        this.cLS = "DangoBrawlSettle";
        this.uLS = () =>
        {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceStarted; this.uLS), ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close"; this.cLS)
        };
        this.WmM = "DangoBrawlLeaveSettle";
        this.KmM = .3;
        this.QmM = 3e3;
        this.XmM = 1500;
        this.YmM = 5;
        this.BLM = new Set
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
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSetGameModeDataDone; this.dYc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlShopStateTipsClosed; this.aLS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this._LS)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSetGameModeDataDone; this.dYc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlShopStateTipsClosed; this.aLS), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlThreeChooseClosed; this._LS)
    }
    drv()
    {
        var e = ModelManager_1.ModelManager.GameModeModel?.InstanceDungeon?.InstSubType;
        ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() && void 0 !== e && 58 === e && ((e = new UE.DamageConfig).EnableCompactNumberFormat = !0; e.DamageFormatType = 2, ControllerHolder_1.ControllerHolder.DamageUiController.SetUeDamageConfig(e))
    }
    iLS()
    {
        if (void 0 !== this.CNe)
        {
            const t = this.tLS;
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
                this.tLS = void 0
            }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(e))
        }
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(28545; e =>
        {
            this.rny(e)
        }), Net_1.Net.Register(18339; e =>
        {
            this.ony(e)
        }), Net_1.Net.Register(29171; e =>
        {
            this.nny(e)
        }), Net_1.Net.Register(26771; e =>
        {
            this.dLS(e)
        }), Net_1.Net.Register(26533; e =>
        {
            this.mLS(e)
        }), Net_1.Net.Register(27996; e =>
        {
            this.gLS(e)
        }), Net_1.Net.Register(20779; e =>
        {
            this.Zov(e)
        }), Net_1.Net.Register(29564; e =>
        {
            this.tnv(e)
        }), Net_1.Net.Register(15046; e =>
        {
            this.inv(e)
        }), Net_1.Net.Register(27098; e =>
        {
            this.rnv(e)
        }), Net_1.Net.Register(17630; e =>
        {
            this.onv(e)
        }), Net_1.Net.Register(23151; e =>
        {
            this.fLS(e)
        }), Net_1.Net.Register(17267; e =>
        {
            this.nnv(e)
        }), Net_1.Net.Register(23382; e =>
        {
            this.uNv(e)
        }), Net_1.Net.Register(17934; e =>
        {
            this.CLS(e)
        }), Net_1.Net.Register(25853; e =>
        {
            this.pLS(e)
        }), Net_1.Net.Register(16325; e =>
        {
            this.vLS(e)
        }), Net_1.Net.Register(15390; e =>
        {
            this.yLS(e)
        }), Net_1.Net.Register(25822; e =>
        {
            this.SLS(e)
        })
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(28545), Net_1.Net.UnRegister(18339), Net_1.Net.UnRegister(29171), Net_1.Net.UnRegister(26771), Net_1.Net.UnRegister(26533), Net_1.Net.UnRegister(27996), Net_1.Net.UnRegister(20779), Net_1.Net.UnRegister(29564), Net_1.Net.UnRegister(15046), Net_1.Net.UnRegister(27098), Net_1.Net.UnRegister(17630), Net_1.Net.UnRegister(23151), Net_1.Net.UnRegister(17267), Net_1.Net.UnRegister(23382), Net_1.Net.UnRegister(17934), Net_1.Net.UnRegister(25853), Net_1.Net.UnRegister(16325), Net_1.Net.UnRegister(15390), Net_1.Net.UnRegister(25822)
    }
    rny(e)
    {
        (this.CNe?.GetOutGameData())?.UpdateTaskDataList([...e.cMs])
    }
    ony(e)
    {
        this.CNe?.EnsureUnlockReadInitialized();
        e = (this.CNe?.GetOutGameData())?.UpdateRoleDataList([...e.C5n], !0);
        void 0 !== e && 0 < e.length && this.CNe?.OnNewRolesUnlocked(e), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    nny(e)
    {
        this.CNe?.EnsureUnlockReadInitialized();
        e = (this.CNe?.GetOutGameData())?.UpdateItemDataList([...e.$fp], !0);
        void 0 !== e && 0 < e.length && this.CNe?.OnNewItemsUnlocked(e), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    dLS(e)
    {
        this.CNe?.EnsureUnlockReadInitialized();
        e = (this.CNe?.GetOutGameData())?.UpdateLevelDataList([...e.M3c]);
        void 0 !== e && 0 < e.length && this.CNe?.OnNewLevelsUnlocked(e), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    mLS(e)
    {
        (this.CNe?.GetOutGameData())?.UpdateSaveData(e.Uuv)
    }
    gLS(e)
    {
        (this.CNe?.GetOutGameData())?.UpdateShopCoinCost(e.drS), void 0 !== this.CNe && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.CNe.Id)
    }
    Zov(e)
    {
        ControllerHolder_1.ControllerHolder.GameModeController.AddWorldDoneBlocker(async () =>
        {
            var e = ActivityGameplayEntitySystem_1.ActivityGameplayEntitySystem.WaitEntityReady();
            void 0 !== e && await e.Promise
        });
        this.CNe?.ProtoInstBaseNotify(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData();
        this.xLM();
        this.oLS = e.SZ0 === Protocol_1.Aki.Protocol.Tnv.Proto_EventSelect && void 0 !== e.mlu && 0 < e.mlu.DEs.length;
        this.MLS()
    }
    tnv(e)
    {
        this.CNe?.ProtoInstPrepareNotify(e)
    }
    inv(e)
    {
        this.CNe?.ProtoInstEventSelectNotify(e);
        this.nLS |= 2;
        this.hLS()
    }
    rnv(e)
    {
        this.CNe?.ProtoRoundSwitchNotify(e);
        this.xLM();
        this.oLS = void 0 !== e.mlu && 0 < e.mlu.DEs.length;
        this.MLS()
    }
    onv(e)
    {
        this.CNe?.ProtoCoinUpdateNotify(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlCoinUpdated)
    }
    fLS(e)
    {
        this.CNe?.ProtoBagUpdateNotify(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData();
        this.kLM(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagUpdated)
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
    CLS(e)
    {
        this.CNe?.OnStartFightFighters(e.Nz0), ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.InitDango(e.Nz0)
    }
    pLS(e)
    {
        this.CNe?.OnDangoBrawlFighterAttrChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFighterAttrChanged)
    }
    vLS(e)
    {
        this.CNe?.OnDangoBrawlLoseCountChange(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged)
    }
    yLS(e)
    {
        this.CNe?.OnDangoBrawlItemGiveCoinNotify(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemGiveCoinNotify, e)
    }
    SLS(e)
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlItemEffectShowNotify, e)
    }
    async RequestShopRefresh()
    {
        if (!this.GLM(27387, "[商店] 上一发刷新未回，忽略本次请求")) return !1;
        var e = Protocol_1.Aki.Protocol.OY0.create();
        try
        {
            var t = await Net_1.Net.CallAsync(27387, e);
            return void 0 === t ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(t, 22722) && (this.CNe?.OnShopRefreshed(t.flu), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopRefreshed), !0)
        }
        finally
        {
            this.BLM.delete(27387)
        }
    }
    async RequestShopLock(e, t)
    {
        if (!this.GLM(15276, "[商店] 上一发锁定未回，忽略本次请求")) return !1;
        var i = Protocol_1.Aki.Protocol.NY0.create();
        i.pz0 = e;
        i.pBs = t;
        try
        {
            var r = await Net_1.Net.CallAsync(15276, i);
            return void 0 === r ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 16429) && (this.CNe?.OnShopSlotLocked(e, t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopLockChangedNotify, e, t), !0)
        }
        finally
        {
            this.BLM.delete(15276)
        }
    }
    async RequestShopBuy(e, t, i; r = void 0; n = void 0)
    {
        let o = this.CNe.GetShopGoodsSlotIndex(e);
        if (o < 0) return !1;
        if (!this.GLM(16336, "[商店] 上一发购买未回，忽略本次点击")) return !1;
        var a = Protocol_1.Aki.Protocol.HY0.create();
        a.pz0 = e;
        a.vz0 = i;
        a.q6n = r, a.nPv.push(...n ?? []);
        try
        {
            var s = await Net_1.Net.CallAsync(16336, a);
            return void 0 === s ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(s, 15499) && (s.EIy || (o = this.CNe?.OnShopBought(e, t, i, r) ?? -1, ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData()), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopBought, o, e, t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DangoBrawlShopBought"), !0)
        }
        finally
        {
            this.BLM.delete(16336)
        }
    }
    async RequestShopSell(e; t = !1; i = void 0; r = !1)
    {
        if (!this.GLM(17114, "[商店] 上一发售卖未回，忽略本次请求")) return !1;
        var n = Protocol_1.Aki.Protocol.$Y0.create();
        n.dYd = e;
        n.Icv = t, void 0 !== i && n.nPv.push(...i);
        try
        {
            var o = await Net_1.Net.CallAsync(17114, n);
            return void 0 === o ? !1 : !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(o, 20763) && (this.CNe?.OnShopSold(e), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData(), r || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopSold, e), !0)
        }
        finally
        {
            this.BLM.delete(17114)
        }
    }
    get ConsumeComposeFirstUnlock()
    {
        var e = this.rLS;
        return this.rLS = !1, e
    }
    async RequestShopCompose(e, t, i, r, n, o; a = void 0)
    {
        var s = !1 === this.CNe?.GetOutGameData()?.IsItemUnlocked(n);
        _ = Protocol_1.Aki.Protocol.KY0.create();
        r = (_.Sz0.push(...t); _.qpv = r; _.vz0 = o, void 0 !== a && (_.q6n = a), await Net_1.Net.CallAsync(18102, _));
        return void 0 !== r && ((_ = !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 25732)) && (this.rLS = s; this.CNe?.OnShopComposed(t, i, r.yz0, n, o, a), ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlShopComposed, e, r.yz0, n, o, t, i)), _)
    }
    async RequestBagOperate(e)
    {
        if (!this.GLM(16736, "[协议闸门] 拒绝请求：上一发背包操作未回包")) return !1;
        var t = Protocol_1.Aki.Protocol.kY0.create();
        t.mz0.push(...e);
        try
        {
            var i;
            r = await Net_1.Net.CallAsync(16736, t);
            return void 0 === r ? !1 : ((i = !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 26530)) && ModelManager_1.ModelManager.DangoBrawlModel?.GetRollbackController()?.RebuildFromServerData(), i)
        }
        finally
        {
            this.BLM.delete(16736)
        }
    }
    async RequestEventRefresh(e)
    {
        var t = Protocol_1.Aki.Protocol.XY0.create();
        e = (t.Qg1 = e, await Net_1.Net.CallAsync(24299, t));
        return void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23486), !1) : void 0 !== this.CNe && (this.CNe.EventSelectServerData.UpdateSlot(e.Qg1, e.q6n) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlChooseCardRefresh, e.Qg1), !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23486)))
    }
    async RequestEventSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.zY0.create();
        t = (t.Qg1 = e, await Net_1.Net.CallAsync(20144, t));
        return void 0 !== t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 22706), !1) : void 0 !== this.CNe?.InstBase && (this.CNe.InstBase.hz0.length = 0; this.CNe.InstBase.hz0.push(...t.hz0); this.fPM = !0, ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.SetLastEventSelectIndex(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlActiveEventsUpdated), !0))
    }
    async RequestStartFight()
    {
        ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.BattleReportClear();
        var e = Protocol_1.Aki.Protocol.ZY0.create();
        e = await Net_1.Net.CallAsync(19061, e);
        return void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 21032), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "团子乱斗 - 开始战斗请求成功"), !0))
    }
    async RequestFightOver(e = !1)
    {
        var t = Protocol_1.Aki.Protocol.tz0.create();
        t = (t.b8v = e, await Net_1.Net.CallAsync(24115, t));
        return void 0 !== t && (t.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.Q4n, 19008), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "团子乱斗 - 战斗结束请求成功"), e && ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(!1)?.SetHasEnteredAdditionRound(!0), !0))
    }
    async RequestSettle()
    {
        var e = Protocol_1.Aki.Protocol.s_v.create();
        e = await Net_1.Net.CallAsync(20328, e);
        return void 0 !== e && (e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 27928), !1) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("DangoBrawl", 78, "团子乱斗 - 对局结算请求成功"), !0))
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
        return ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1)?.SetIsLeavingBattle(!0), await this.zmM(), ModelManager_1.ModelManager.DangoBrawlModel.DestroyBattleManager(), void 0 === this.CNe || this.CNe.CheckIfClose() || (this.tLS = e), await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest()
    }
    async RestartInstanceDungeon(e = !1)
    {
        var t;
        i = ModelManager_1.ModelManager.DangoBrawlModel?.GetBattleManager(!1);
        i?.SetIsLeavingBattle(!0);
        let r = !1;
        try
        {
            await this.zmM(), e ? void 0 !== (t = this.CNe?.InstBase) && (r = await this.RequestEnterInstanceDungeon(t.e8n, !1, t.Q6n)) : r = await ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.RestartInstanceDungeon()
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
        e.w6n = this.LOe, e.B6n.push(...t), Net_1.Net.Call(20110, e; e =>
        {
            void 0 !== e && (this.CNe?.GetOutGameData()?.SetTaskRewardReceived(t), i?.())
        })
    }
    RequestDangoBrawlScoreReward(t)
    {
        const i = this.CNe?.GetOutGameData()?.GetCanClaimedScoreRewardList() ?? [];
        var e;
        void 0 === this.CNe || i.length <= 0 || ((e = Protocol_1.Aki.Protocol.$By.create()).w6n = this.LOe, e.yfg.push(...i), Net_1.Net.Call(28029, e; e =>
        {
            void 0 !== e && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 27166) : (this.CNe.GetOutGameData().SetScoreRewardReceived(i), t?.()))
        }))
    }
    IsThreeChooseBlocking()
    {
        return this.oLS && !this.fPM
    }
    MLS()
    {
        this.nLS = 0;
        this.sLS = 0;
        this.fPM = !this.oLS
    }
    hLS()
    {
        3 == (3 & this.nLS) && UiManager_1.UiManager.OpenView("DangoBrawlChooseCardView")
    }
    lLS()
    {
        var e = this.oLS ? 3 : 1;
        (this.sLS & e) == e && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRoundStartEffectsReady), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DangoBrawlRoundStartAnimDone"))
    }
    TryPlayRoleUnlockQueue()
    {
        var e;
        this.JLy || void 0 !== (e = this.CNe?.GetOutGameData()?.DequeueUnlockNotifyRole()) && (this.JLy = !0, UiManager_1.UiManager.OpenView("DangoBrawlRoleUnlockView", Object.assign(new DangoBrawlInterface_1.DangoBrawlRoleUnlockViewOpenData,
        {
            RoleId: e,
            OnCloseCallback: () =>
            {
                this.JLy = !1;
                this.TryPlayRoleUnlockQueue()
            }
        })))
    }
    PlaySettleLevelSequence(e, t)
    {
        var i, r;
        e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetRoleConfigById(e);
        void 0 !== e && (e = e, t || void 0 === (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager()?.GetEntity(!0)?.GetComponent(DangoBrawlMontageComponent_1.DangoBrawlMontageComponent)) || i.IsPlayingDefeat() || (i.ResetTerminalState(), i.PlayDefeat()); i = t ? e.WinFlowListName : e.LoseFlowListName; r = t ? e.WinFlowId : e.LoseFlowId; t = t ? e.WinStateId : e.LoseStateId, ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreen("Start"; this.cLS), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceStarted; this.uLS), ControllerHolder_1.ControllerHolder.FlowController.StartFlow(i, r, t), void 0 !== UiManager_1.UiManager.GetViewByName("DangoBrawlPauseView")) && TimerSystem_1.TimerSystem.Delay(() =>
        {
            UiManager_1.UiManager.CloseView("DangoBrawlPauseView")
        }, 200)
    }
    async zmM()
    {
        if (ModelManager_1.ModelManager.PlotModel.IsInPlot)
        {
            await Promise.race([ControllerHolder_1.ControllerHolder.LevelLoadingController.WaitOpenLoading(28, 3; this.WmM; this.KmM), TimerSystem_1.RealTimeTimerSystem.Wait(this.XmM)]), TimerSystem_1.RealTimeTimerSystem.Delay(() =>
            {
                ControllerHolder_1.ControllerHolder.LevelLoadingController.CloseLoading(28; this.WmM, void 0, 0)
            }; this.QmM, void 0; this.WmM);
            const t = ModelManager_1.ModelManager.PlotModel.PlotResult.FlowIncId;
            i = new CustomPromise_1.CustomPromise;
            var e = e =>
            {
                e.FlowIncId === t && i.SetResult()
            };
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkEnd, e);
            try
            {
                ControllerHolder_1.ControllerHolder.FlowController.EnableSkip(!0), ControllerHolder_1.ControllerHolder.FlowController.BackgroundFlow("团子乱斗结算离场", !1), ModelManager_1.ModelManager.PlotModel.IsInPlot && 0 !== await Promise.race([i.Promise.then(() => 0), TimerSystem_1.TimerSystem.Wait(this.YmM * TimeUtil_1.TimeUtil.InverseMillisecond).then(() => 1)]) && Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 78, "团子乱斗 - 等待结算剧情结束超时，直接离场")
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
    GLM(e, t)
    {
        return this.BLM.has(e) ? (Log_1.Log.CheckWarn() && Log_1.Log.Warn("DangoBrawl", 109, t), !1) : (this.BLM.add(e), !0)
    }
    xLM()
    {
        this.BLM.clear()
    }
    kLM()
    {
        this.BLM.delete(16736)
    }
    get IsBagOperatePending()
    {
        return this.BLM.has(16736)
    }
}
exports.ActivityDangoBrawlController = ActivityDangoBrawlController;
//# sourceMappingURL=ActivityDangoBrawlController.js.map
