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
        Net_1.Net.Register(21250; this.vcC), Net_1.Net.Register(22462; this.ycC), Net_1.Net.Register(28212; this.ScC), Net_1.Net.Register(27388; this.McC), Net_1.Net.Register(18658; this.EcC), Net_1.Net.Register(19934; this.IcC), Net_1.Net.Register(29252; this.l80), Net_1.Net.Register(22758; this.TcC), Net_1.Net.Register(22577; this.T$p), Net_1.Net.Register(22095; this.ZJp), Net_1.Net.Register(16852; this.wy0), Net_1.Net.Register(18428; this.$R0), Net_1.Net.Register(22592; this.eZp), Net_1.Net.Register(17705; this.oLv), Net_1.Net.Register(17879; this.hMy)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(21250), Net_1.Net.UnRegister(22462), Net_1.Net.UnRegister(28212), Net_1.Net.UnRegister(27388), Net_1.Net.UnRegister(18658), Net_1.Net.UnRegister(19934), Net_1.Net.UnRegister(29252), Net_1.Net.UnRegister(22758), Net_1.Net.UnRegister(22577), Net_1.Net.UnRegister(22095), Net_1.Net.UnRegister(16852), Net_1.Net.UnRegister(18428), Net_1.Net.UnRegister(22592), Net_1.Net.UnRegister(17705), Net_1.Net.UnRegister(17879)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("LevelUpView", KurotatoController.I0y, "KurotatoController.CheckCanOpenLevelUpView")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("LevelUpView", KurotatoController.I0y)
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
        var t = Protocol_1.Aki.Protocol.KXv.create();
        e = (t.gG_ = e, await Net_1.Net.CallAsync(27518, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 29528)
    }
    static async RequestKurotatoChestRewardSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.jYg.create();
        e = (t.AJg = e, await Net_1.Net.CallAsync(16737, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17343)
    }
    static async RequestKurotatoUpgradeRewardSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.KYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(27663, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24706)
    }
    static async RequestKurotatoUpgradeRewardRefresh()
    {
        var e = Protocol_1.Aki.Protocol.XYg.create();
        e = await Net_1.Net.CallAsync(28100, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28519) && (ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), !0)
    }
    static async RequestKurotatoShopProductSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.zYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(16563, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 19872) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardLock(e)
    {
        var t = Protocol_1.Aki.Protocol.eJg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(24575, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 15163) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardRefresh()
    {
        var e = Protocol_1.Aki.Protocol.iJg.create();
        e = await Net_1.Net.CallAsync(20283, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27703) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoEndShopStep(e)
    {
        var t = Protocol_1.Aki.Protocol.aJg.create();
        e = (t.BJg = e, await Net_1.Net.CallAsync(21674, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 29795)
    }
    static async RequestKurotatoStepAdvance()
    {
        var e = Protocol_1.Aki.Protocol.JRv.create();
        e = (e.aJu = "UAd"; e.UAd = Protocol_1.Aki.Protocol.tLv.create(), await Net_1.Net.CallAsync(20531, e));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 15459), 1))
    }
    static CheckInKurotatoInstance()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 51 !== e.InstSubType)
    }
    static async RequestKurotatoRefineWeapon(e)
    {
        var t = Protocol_1.Aki.Protocol.lJg.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(29894, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27586) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("kurotato_weaponcombinsucceed"), !0)
    }
    static async RequestKurotatoRoleRecord()
    {
        var e = Protocol_1.Aki.Protocol.gEp.create();
        e = await Net_1.Net.CallAsync(17444, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28587) && (ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveState(Protocol_1.Aki.Protocol.sXp.Proto_ClientSaved), ModelManager_1.ModelManager.KurotatoModel.MarkNeedShowSaveTip(), !0)
    }
    static async RequestKurotatoSettlement()
    {
        var e = Protocol_1.Aki.Protocol.tXp.create();
        e = await Net_1.Net.CallAsync(22576, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23404)
    }
    static async RequestKurotatoEndSpecialWaveCombat()
    {
        var e = Protocol_1.Aki.Protocol.$o0.create();
        e = await Net_1.Net.CallAsync(25540, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 29565)
    }
    static async RequestKurotatoReChallenge(e)
    {
        var t = Protocol_1.Aki.Protocol.Tp0.create();
        e = (t.bp0 = e, await Net_1.Net.CallAsync(29257, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18400) && (ModelManager_1.ModelManager.KurotatoModel.ClearInGameData(), !0)
    }
    static async RequestKurotatoSellWeapon(e)
    {
        var t = Protocol_1.Aki.Protocol.KCC.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(26310, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23900) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), !0)
    }
    static async RequestKurotatoGoldAdd(e)
    {
        Macro_1.NOT_SHIPPING_ENVIRONMENT && e <= 0 && Log_1.Log.CheckError() && Log_1.Log.Error("Kurotato", 21, "RequestKurotatoGoldAdd called with invalid goldCount, must be positive", ["goldCount", e]);
        var t = Protocol_1.Aki.Protocol.y5v.create();
        e = (t.M5v = e, await Net_1.Net.CallAsync(20202, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 25387, !1)
    }
    static async RequestKurotatoConditionGroupState(t)
    {
        const o = new Set;
        var e = Protocol_1.Aki.Protocol.hsy.create();
        e = (e._sy = 135; e.Ghu = [t], await Net_1.Net.CallAsync(25166, e));
        return ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24103) || e.usy.find(e => e.XBd === t)?.qS_.forEach(e => o.add(e)), o
    }
    static Nwy()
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
    static oBv()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        e.GetBattleMusicStarted() && (e.SetBattleMusicStarted(!1), AudioSystem_1.AudioSystem.PostEvent(KUROTATO_BATTLE_MUSIC_STOP))
    }
    static LeaveInstanceDungeon()
    {
        KurotatoController.oBv();
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData();
        e && !e.CheckIfClose() && (KurotatoController.o_0 = !0), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
    }
}(exports.KurotatoController = KurotatoController).o_0 = !1, KurotatoController.$Ge = e =>
{
    "KurotatoPauseView" === e && KurotatoController.Nwy()
};
KurotatoController.I0y = () => !KurotatoController.CheckInKurotatoInstance();
KurotatoController.vcC = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "OnKurotatoStepUpdateNotify", ["_wd", e._wd], ["fJg", e.fJg], ["gJg", e.gJg], ["CJg", e.CJg], ["pJg", e.pJg], ["xAd", e.xAd], ["UAd", e.UAd], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.SetStepData(e);
    var e = ModelManager_1.ModelManager.KurotatoModel.GetStep();
    t = (0 !== e || ModelManager_1.ModelManager.KurotatoModel.GetBattleMusicStarted() || (ModelManager_1.ModelManager.KurotatoModel.SetBattleMusicStarted(!0), AudioSystem_1.AudioSystem.PostEvent(KUROTATO_BATTLE_MUSIC_PLAY)), ModelManager_1.ModelManager.KurotatoModel.GetPrevStep());
    6 !== e && 6 === t && ModelManager_1.ModelManager.KurotatoModel.GetIsStepStart() ? UiManager_1.UiManager.IsViewOpen("KurotatoContentView") || UiManager_1.UiManager.OpenView("KurotatoContentView") : 0 === e && UiManager_1.UiManager.IsViewOpen("KurotatoContentView") && UiManager_1.UiManager.CloseView("KurotatoContentView"), KurotatoController.Nwy()
};
KurotatoController.ycC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetChestRewardData(e.L8n, e.PJg, e.I9n, e.EJg), KurotatoController.Nwy()
};
KurotatoController.ScC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), KurotatoController.Nwy()
};
KurotatoController.McC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetCurLevelId(e.gG_), ModelManager_1.ModelManager.KurotatoModel.SetRoleId(e.s4c), ModelManager_1.ModelManager.KurotatoModel.SetSystemPropertyValues(e.VIC, e.HIC), ModelManager_1.ModelManager.KurotatoModel.UpdateItemPanel(e.vJg), ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.yJg), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "OnKurotatoSystemInfoNotify", ["CurLevelId", ModelManager_1.ModelManager.KurotatoModel.GetCurLevelId()], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.BattleData.SetBehaviorTreeVar(e.i9u), KscController_1.KuroSimpleCombatController.CurSubController?.OnSystemInfoNotify(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnSystemInfoUpdate)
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
KurotatoController.l80 = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateItemPanel(e.DJg)
};
KurotatoController.TcC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg)
}, KurotatoController.T$p = e =>
{
    KurotatoController.oBv(), ModelManager_1.ModelManager.KurotatoModel.SetSettlementData(e), UiManager_1.UiManager.OpenView("KurotatoSettleView")
};
KurotatoController.ZJp = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveState(e.sXp), ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveIsPopView(e.aXp), ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveInstInfos(e.iE_ ?? []), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnRoleSaveStateUpdate), e.aXp && (e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(509), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
};
KurotatoController.nye = () =>
{
    KurotatoController.o_0 && (KurotatoController.o_0 = !1, KurotatoController.tHu())
};
KurotatoController.jUc = (e, t) =>
{
    e = 0 < e ? ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e) : void 0;
    t = 51 === (0 < t ? ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t) : void 0)?.InstSubType, t ? ControllerHolder_1.ControllerHolder.SkillButtonUiController.AddEventInterface(ModelManager_1.ModelManager.KurotatoModel.BattleData) : ControllerHolder_1.ControllerHolder.SkillButtonUiController.RemoveEventInterface(ModelManager_1.ModelManager.KurotatoModel.BattleData);
    e = 51 === e?.InstSubType;
    e && !t && KurotatoController.oBv(), e && ModelManager_1.ModelManager.KurotatoModel.ClearInGameData()
};
KurotatoController.wy0 = e =>
{
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnPropertyUpdate, e.VIC), ModelManager_1.ModelManager.KurotatoModel.UpdateSystemPropertyValues(e.VIC, e.HIC)
}, KurotatoController.$R0 = e =>
{
    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("kurotato_weaponcombinsucceed"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWeaponRefined, e.cS0)
};
KurotatoController.eZp = e =>
{
    KurotatoController.oBv(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnPlayerDie)
};
KurotatoController.oLv = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetReChallengeCount(e.lEv, e._Ev)
};
KurotatoController.hMy = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetNextWaveType(e.aiv, e.ARy), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnNextWaveTypeUpdate)
};
//# sourceMappingURL=KurotatoController.js.map
