"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
Macro_1 = require("../../../Core/Preprocessor/Macro");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
KscController_1 = require("../../KuroSimpleCombat/KscController");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
SplashScreenTask_1 = require("../SplashScreen/SplashScreenTask");
KUROTATO_BATTLE_MUSIC_PLAY = "play_ui_music_3_5_wuyinweiji";
KUROTATO_BATTLE_MUSIC_STOP = "stop_ui_music_3_5_wuyinweiji";
class KurotatoController extends UiControllerBase_1.UiControllerBase
{
    static OnInit()
    {
        return !0
    }
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(21675; this.vcC), Net_1.Net.Register(16697; this.ycC), Net_1.Net.Register(28125; this.ScC), Net_1.Net.Register(25924; this.McC), Net_1.Net.Register(29637; this.EcC), Net_1.Net.Register(28135; this.IcC), Net_1.Net.Register(26299; this.y60), Net_1.Net.Register(27197; this.TcC), Net_1.Net.Register(19144; this.y$p), Net_1.Net.Register(16408; this.XJp), Net_1.Net.Register(21642; this.yy0), Net_1.Net.Register(18757; this.dR0), Net_1.Net.Register(22203; this.YJp), Net_1.Net.Register(29784; this.Pgv), Net_1.Net.Register(15704; this.PUv)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(21675), Net_1.Net.UnRegister(16697), Net_1.Net.UnRegister(28125), Net_1.Net.UnRegister(25924), Net_1.Net.UnRegister(29637), Net_1.Net.UnRegister(28135), Net_1.Net.UnRegister(26299), Net_1.Net.UnRegister(27197), Net_1.Net.UnRegister(19144), Net_1.Net.UnRegister(16408), Net_1.Net.UnRegister(21642), Net_1.Net.UnRegister(18757), Net_1.Net.UnRegister(22203), Net_1.Net.UnRegister(29784), Net_1.Net.UnRegister(15704)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoPlayerOneHpLeft; this._20), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoPlayerOneHpLeft; this._20), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("LevelUpView", KurotatoController.nUv, "KurotatoController.CheckCanOpenLevelUpView")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("LevelUpView", KurotatoController.nUv)
    }
    static RequestEnterInst(e, t, o)
    {
        o = {
            NId: o,
            Q6n: t,
            gG_: e
        };
        let r = t;
        0 === t && (t = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().GetKurotatoLevelData(e); r = t.ArchivedData?.Q6n ?? 0);
        e = ModelManager_1.ModelManager.KurotatoModel.GetRoleDataByKurotatoRoleId(r).GetDataId();
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.mJg = o, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(0, [e])
    }
    static async RequestKurotatoLevelRecordDelete(e)
    {
        var t = Protocol_1.Aki.Protocol.Uwv.create();
        e = (t.gG_ = e, await Net_1.Net.CallAsync(27985, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20735)
    }
    static async RequestKurotatoChestRewardSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.jYg.create();
        e = (t.AJg = e, await Net_1.Net.CallAsync(27661, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18758)
    }
    static async RequestKurotatoUpgradeRewardSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.KYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(20342, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 26429)
    }
    static async RequestKurotatoUpgradeRewardRefresh()
    {
        var e = Protocol_1.Aki.Protocol.XYg.create();
        e = await Net_1.Net.CallAsync(19786, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28705) && (ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), !0)
    }
    static async RequestKurotatoShopProductSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.zYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(23948, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20363) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardLock(e)
    {
        var t = Protocol_1.Aki.Protocol.eJg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(23107, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 16688) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardRefresh()
    {
        var e = Protocol_1.Aki.Protocol.iJg.create();
        e = await Net_1.Net.CallAsync(22356, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 16354) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoEndShopStep(e)
    {
        var t = Protocol_1.Aki.Protocol.aJg.create();
        e = (t.BJg = e, await Net_1.Net.CallAsync(24812, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21360)
    }
    static async RequestKurotatoStepAdvance()
    {
        var e = Protocol_1.Aki.Protocol.efv.create();
        e = (e.aJu = "UAd"; e.UAd = Protocol_1.Aki.Protocol.rfv.create(), await Net_1.Net.CallAsync(18766, e));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 27590), 1))
    }
    static CheckInKurotatoInstance()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 51 !== e.InstSubType)
    }
    static async RequestKurotatoRefineWeapon(e)
    {
        var t = Protocol_1.Aki.Protocol.lJg.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(28496, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27032) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("kurotato_weaponcombinsucceed"), !0)
    }
    static async RequestKurotatoRoleRecord()
    {
        var e = Protocol_1.Aki.Protocol.gEp.create();
        e = await Net_1.Net.CallAsync(28986, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20066) && (ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveState(Protocol_1.Aki.Protocol.tXp.Proto_ClientSaved), ModelManager_1.ModelManager.KurotatoModel.MarkNeedShowSaveTip(), !0)
    }
    static async RequestKurotatoSettlement()
    {
        var e = Protocol_1.Aki.Protocol.YQp.create();
        e = await Net_1.Net.CallAsync(16386, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27147)
    }
    static async RequestKurotatoEndSpecialWaveCombat()
    {
        var e = Protocol_1.Aki.Protocol.Go0.create();
        e = await Net_1.Net.CallAsync(18316, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 15848)
    }
    static async RequestKurotatoReChallenge(e)
    {
        var t = Protocol_1.Aki.Protocol.pp0.create();
        e = (t.yp0 = e, await Net_1.Net.CallAsync(18264, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21500)
    }
    static async RequestKurotatoSellWeapon(e)
    {
        var t = Protocol_1.Aki.Protocol.KCC.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(19680, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23432) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), !0)
    }
    static async RequestKurotatoGoldAdd(e)
    {
        var t = Protocol_1.Aki.Protocol.fEv.create();
        e = (t.pEv = e, await Net_1.Net.CallAsync(27337, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 25722, !1)
    }
    static async RequestKurotatoConditionGroupState(t)
    {
        const o = new Set;
        var e = Protocol_1.Aki.Protocol.tAv.create();
        e = (e.rAv = 135; e.Ghu = [t], await Net_1.Net.CallAsync(16543, e));
        return ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 16794) || e.oAv.find(e => e.XBd === t)?.qS_.forEach(e => o.add(e)), o
    }
    static Rxv()
    {
        if (!UiManager_1.UiManager.IsViewOpen("KurotatoPauseView"))
        {
            var t = ModelManager_1.ModelManager.KurotatoModel;
            o = t.GetStep();
            let e = void 0;
            var r = t.GetIsStepStart();
            r && 1 === o && 0 < t.GetChestItemId() ? e = "KurotatoBoxDropMainView" : r && 4 === o && 0 < t.GetUpgradeRewardData().length ? e = "KurotatoAttrSelectMainView" : r && 2 === o && (e = "KurotatoShopMainView");
            for (const a of ["KurotatoBoxDropMainView", "KurotatoAttrSelectMainView", "KurotatoShopMainView"]) a !== e && UiManager_1.UiManager.IsViewOpen(a) && UiManager_1.UiManager.CloseView(a);
            void 0 === e || UiManager_1.UiManager.IsViewOpen(e) || UiManager_1.UiManager.OpenView(e)
        }
    }
    static tHu()
    {
        const e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData();
        var t;
        e && (t = new SplashScreenTask_1.SplashScreenTask(0, 1, () =>
        {
            UiManager_1.UiManager.OpenView("KurotatoMainView", e)
        }), ControllerHolder_1.ControllerHolder.SplashScreenController.PushSplashScreenTask(t))
    }
    static H0v()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        e.GetBattleMusicStarted() && (e.SetBattleMusicStarted(!1), AudioSystem_1.AudioSystem.PostEvent(KUROTATO_BATTLE_MUSIC_STOP))
    }
    static LeaveInstanceDungeon()
    {
        KurotatoController.H0v();
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData();
        e && !e.CheckIfClose() && (KurotatoController.z10 = !0), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
    }
}(exports.KurotatoController = KurotatoController).z10 = !1, KurotatoController.$Ge = e =>
{
    "KurotatoPauseView" === e && KurotatoController.Rxv()
};
KurotatoController.nUv = () => !KurotatoController.CheckInKurotatoInstance();
KurotatoController.vcC = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "OnKurotatoStepUpdateNotify", ["_wd", e._wd], ["fJg", e.fJg], ["gJg", e.gJg], ["CJg", e.CJg], ["pJg", e.pJg], ["xAd", e.xAd], ["UAd", e.UAd], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.SetStepData(e);
    var e = ModelManager_1.ModelManager.KurotatoModel.GetStep();
    t = (0 !== e || ModelManager_1.ModelManager.KurotatoModel.GetBattleMusicStarted() || (ModelManager_1.ModelManager.KurotatoModel.SetBattleMusicStarted(!0), AudioSystem_1.AudioSystem.PostEvent(KUROTATO_BATTLE_MUSIC_PLAY)), ModelManager_1.ModelManager.KurotatoModel.GetPrevStep());
    6 !== e && 6 === t && ModelManager_1.ModelManager.KurotatoModel.GetIsStepStart() ? UiManager_1.UiManager.IsViewOpen("KurotatoContentView") || UiManager_1.UiManager.OpenView("KurotatoContentView") : 0 === e && UiManager_1.UiManager.IsViewOpen("KurotatoContentView") && UiManager_1.UiManager.CloseView("KurotatoContentView"), KurotatoController.Rxv()
};
KurotatoController.ycC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetChestRewardData(e.L8n, e.PJg, e.I9n, e.EJg), KurotatoController.Rxv()
};
KurotatoController.ScC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), KurotatoController.Rxv()
};
KurotatoController.McC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetCurLevelId(e.gG_), ModelManager_1.ModelManager.KurotatoModel.SetRoleId(e.s4c), ModelManager_1.ModelManager.KurotatoModel.SetSystemPropertyValues(e.VIC, e.HIC), ModelManager_1.ModelManager.KurotatoModel.UpdateItemPanel(e.vJg), ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.yJg), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 86, "OnKurotatoSystemInfoNotify", ["CurLevelId", ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId()], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.BattleData.SetBehaviorTreeVar(e.i9u), KscController_1.KuroSimpleCombatController.CurSubController?.OnSystemInfoNotify(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnSystemInfoUpdate)
};
KurotatoController.EcC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg)
};
KurotatoController.IcC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateItem(
    {
        ItemId: e.UJg.L8n,
        Count: e.UJg.m9n
    }, e.lWn)
};
KurotatoController.y60 = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateItemPanel(e.DJg)
};
KurotatoController.TcC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg)
}, KurotatoController.y$p = e =>
{
    KurotatoController.H0v(), ModelManager_1.ModelManager.KurotatoModel.SetSettlementData(e), UiManager_1.UiManager.OpenView("KurotatoSettleView")
};
KurotatoController.XJp = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveState(e.tXp), ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveIsPopView(e.iXp), ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveInstInfos(e.iE_ ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnRoleSaveStateUpdate), e.iXp && (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(509), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
};
KurotatoController.nye = () =>
{
    KurotatoController.z10 && (KurotatoController.z10 = !1, KurotatoController.tHu())
};
KurotatoController.jUc = (e, t) =>
{
    e = 0 < e ? ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e) : void 0;
    t = 51 === (0 < t ? ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t) : void 0)?.InstSubType;
    t ? ControllerHolder_1.ControllerHolder.SkillButtonUiController.AddEventInterface(ModelManager_1.ModelManager.KurotatoModel.BattleData) : ControllerHolder_1.ControllerHolder.SkillButtonUiController.RemoveEventInterface(ModelManager_1.ModelManager.KurotatoModel.BattleData), 51 !== e?.InstSubType || t || (KurotatoController.H0v(), ModelManager_1.ModelManager.KurotatoModel.ClearInGameData())
};
KurotatoController.yy0 = e =>
{
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnPropertyUpdate, e.VIC), ModelManager_1.ModelManager.KurotatoModel.UpdateSystemPropertyValues(e.VIC, e.HIC)
};
KurotatoController._20 = () =>
{
    var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(532);
    e.FunctionMap.set(2, () =>
    {
        KurotatoController.RequestKurotatoEndSpecialWaveCombat()
    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
};
KurotatoController.dR0 = e =>
{
    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("kurotato_weaponcombinsucceed"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWeaponRefined, e.nS0)
};
KurotatoController.YJp = e =>
{
    KurotatoController.H0v(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnPlayerDie)
};
KurotatoController.Pgv = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetReChallengeCount(e.Jcv, e.Zcv)
};
KurotatoController.PUv = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetNextWaveType(e.Vz0, e.cxv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnNextWaveTypeUpdate)
};
//# sourceMappingURL=KurotatoController.js.map
