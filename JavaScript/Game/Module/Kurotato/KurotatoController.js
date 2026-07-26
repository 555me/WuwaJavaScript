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
        Net_1.Net.Register(26085; this.vcC), Net_1.Net.Register(17018; this.ycC), Net_1.Net.Register(24259; this.ScC), Net_1.Net.Register(18689; this.McC), Net_1.Net.Register(28757; this.EcC), Net_1.Net.Register(26544; this.IcC), Net_1.Net.Register(29666; this.i80), Net_1.Net.Register(16492; this.TcC), Net_1.Net.Register(15453; this.T$p), Net_1.Net.Register(16143; this.ZJp), Net_1.Net.Register(26316; this.wy0), Net_1.Net.Register(17448; this.$R0), Net_1.Net.Register(25607; this.eZp), Net_1.Net.Register(24181; this.nSv), Net_1.Net.Register(21233; this.CYv)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(26085), Net_1.Net.UnRegister(17018), Net_1.Net.UnRegister(24259), Net_1.Net.UnRegister(18689), Net_1.Net.UnRegister(28757), Net_1.Net.UnRegister(26544), Net_1.Net.UnRegister(29666), Net_1.Net.UnRegister(16492), Net_1.Net.UnRegister(15453), Net_1.Net.UnRegister(16143), Net_1.Net.UnRegister(26316), Net_1.Net.UnRegister(17448), Net_1.Net.UnRegister(25607), Net_1.Net.UnRegister(24181), Net_1.Net.UnRegister(21233)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.KurotatoPlayerOneHpLeft; this.$20), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDone; this.nye), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.KurotatoPlayerOneHpLeft; this.$20), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("LevelUpView", KurotatoController.FKv, "KurotatoController.CheckCanOpenLevelUpView")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("LevelUpView", KurotatoController.FKv)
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
        var t = Protocol_1.Aki.Protocol.v3v.create();
        e = (t.gG_ = e, await Net_1.Net.CallAsync(15739, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 26980)
    }
    static async RequestKurotatoChestRewardSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.jYg.create();
        e = (t.AJg = e, await Net_1.Net.CallAsync(18811, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17303)
    }
    static async RequestKurotatoUpgradeRewardSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.KYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(15564, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18302)
    }
    static async RequestKurotatoUpgradeRewardRefresh()
    {
        var e = Protocol_1.Aki.Protocol.XYg.create();
        e = await Net_1.Net.CallAsync(19466, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21842) && (ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), !0)
    }
    static async RequestKurotatoShopProductSelect(e)
    {
        var t = Protocol_1.Aki.Protocol.zYg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(20518, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18024) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardLock(e)
    {
        var t = Protocol_1.Aki.Protocol.eJg.create();
        e = (t.IJg = e, await Net_1.Net.CallAsync(18252, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21589) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoShopRewardRefresh()
    {
        var e = Protocol_1.Aki.Protocol.iJg.create();
        e = await Net_1.Net.CallAsync(19667, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28906) && (ModelManager_1.ModelManager.KurotatoModel.SetShopData(e.DJg), !0)
    }
    static async RequestKurotatoEndShopStep(e)
    {
        var t = Protocol_1.Aki.Protocol.aJg.create();
        e = (t.BJg = e, await Net_1.Net.CallAsync(28894, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28418)
    }
    static async RequestKurotatoStepAdvance()
    {
        var e = Protocol_1.Aki.Protocol.ESv.create();
        e = (e.aJu = "UAd"; e.UAd = Protocol_1.Aki.Protocol.TSv.create(), await Net_1.Net.CallAsync(22894, e));
        return !(!e || e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 27859), 1))
    }
    static CheckInKurotatoInstance()
    {
        var e;
        return !(!ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() || (e = ModelManager_1.ModelManager.CreatureModel.GetInstanceId(), !(e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e))) || 51 !== e.InstSubType)
    }
    static async RequestKurotatoRefineWeapon(e)
    {
        var t = Protocol_1.Aki.Protocol.lJg.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(19495, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24124) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("kurotato_weaponcombinsucceed"), !0)
    }
    static async RequestKurotatoRoleRecord()
    {
        var e = Protocol_1.Aki.Protocol.gEp.create();
        e = await Net_1.Net.CallAsync(19994, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 15923) && (ModelManager_1.ModelManager.KurotatoModel.SetRoleSaveState(Protocol_1.Aki.Protocol.sXp.Proto_ClientSaved), ModelManager_1.ModelManager.KurotatoModel.MarkNeedShowSaveTip(), !0)
    }
    static async RequestKurotatoSettlement()
    {
        var e = Protocol_1.Aki.Protocol.tXp.create();
        e = await Net_1.Net.CallAsync(21185, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24442)
    }
    static async RequestKurotatoEndSpecialWaveCombat()
    {
        var e = Protocol_1.Aki.Protocol.$o0.create();
        e = await Net_1.Net.CallAsync(22215, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 26978)
    }
    static async RequestKurotatoReChallenge(e)
    {
        var t = Protocol_1.Aki.Protocol.Tp0.create();
        e = (t.bp0 = e, await Net_1.Net.CallAsync(24301, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20950)
    }
    static async RequestKurotatoSellWeapon(e)
    {
        var t = Protocol_1.Aki.Protocol.KCC.create();
        e = (t.Qtm = e, await Net_1.Net.CallAsync(25593, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27017) && (ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg), !0)
    }
    static async RequestKurotatoGoldAdd(e)
    {
        var t = Protocol_1.Aki.Protocol.Lxv.create();
        e = (t.bxv = e, await Net_1.Net.CallAsync(25435, t));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23893, !1)
    }
    static async RequestKurotatoConditionGroupState(t)
    {
        const o = new Set;
        var e = Protocol_1.Aki.Protocol.F7v.create();
        e = (e.V7v = 135; e.Ghu = [t], await Net_1.Net.CallAsync(23525, e));
        return ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20332) || e.H7v.find(e => e.XBd === t)?.qS_.forEach(e => o.add(e)), o
    }
    static eey()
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
    static ZLv()
    {
        var e = ModelManager_1.ModelManager.KurotatoModel;
        e.GetBattleMusicStarted() && (e.SetBattleMusicStarted(!1), AudioSystem_1.AudioSystem.PostEvent(KUROTATO_BATTLE_MUSIC_STOP))
    }
    static LeaveInstanceDungeon()
    {
        KurotatoController.ZLv();
        var e = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController?.GetActivityData();
        e && !e.CheckIfClose() && (KurotatoController.o_0 = !0), ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeon()
    }
}(exports.KurotatoController = KurotatoController).o_0 = !1, KurotatoController.$Ge = e =>
{
    "KurotatoPauseView" === e && KurotatoController.eey()
};
KurotatoController.FKv = () => !KurotatoController.CheckInKurotatoInstance();
KurotatoController.vcC = e =>
{
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Kurotato", 87, "OnKurotatoStepUpdateNotify", ["_wd", e._wd], ["fJg", e.fJg], ["gJg", e.gJg], ["CJg", e.CJg], ["pJg", e.pJg], ["xAd", e.xAd], ["UAd", e.UAd], ["CurWaveNum", ModelManager_1.ModelManager.KurotatoModel.CurWaveNum]), ModelManager_1.ModelManager.KurotatoModel.SetStepData(e);
    var e = ModelManager_1.ModelManager.KurotatoModel.GetStep();
    t = (0 !== e || ModelManager_1.ModelManager.KurotatoModel.GetBattleMusicStarted() || (ModelManager_1.ModelManager.KurotatoModel.SetBattleMusicStarted(!0), AudioSystem_1.AudioSystem.PostEvent(KUROTATO_BATTLE_MUSIC_PLAY)), ModelManager_1.ModelManager.KurotatoModel.GetPrevStep());
    0 !== e && 0 === t ? UiManager_1.UiManager.IsViewOpen("KurotatoContentView") || UiManager_1.UiManager.OpenView("KurotatoContentView") : 0 === e && UiManager_1.UiManager.IsViewOpen("KurotatoContentView") && UiManager_1.UiManager.CloseView("KurotatoContentView"), KurotatoController.eey()
};
KurotatoController.ycC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetChestRewardData(e.L8n, e.PJg, e.I9n, e.EJg), KurotatoController.eey()
};
KurotatoController.ScC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetUpgradeRewardData(e.DJg), KurotatoController.eey()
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
KurotatoController.i80 = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateItemPanel(e.DJg)
};
KurotatoController.TcC = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.UpdateWeapon(e.DJg)
}, KurotatoController.T$p = e =>
{
    KurotatoController.ZLv(), ModelManager_1.ModelManager.KurotatoModel.SetSettlementData(e), UiManager_1.UiManager.OpenView("KurotatoSettleView")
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
    e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
    t = 51 === ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(t)?.InstSubType;
    t ? ControllerHolder_1.ControllerHolder.SkillButtonUiController.AddEventInterface(ModelManager_1.ModelManager.KurotatoModel.BattleData) : ControllerHolder_1.ControllerHolder.SkillButtonUiController.RemoveEventInterface(ModelManager_1.ModelManager.KurotatoModel.BattleData), 51 !== e?.InstSubType || t || (KurotatoController.ZLv(), ModelManager_1.ModelManager.KurotatoModel.ClearInGameData())
};
KurotatoController.wy0 = e =>
{
    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnPropertyUpdate, e.VIC), ModelManager_1.ModelManager.KurotatoModel.UpdateSystemPropertyValues(e.VIC, e.HIC)
}, KurotatoController.$20 = () =>
{
    var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(532);
    e.FunctionMap.set(2, () =>
    {
        KurotatoController.RequestKurotatoEndSpecialWaveCombat()
    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
}, KurotatoController.$R0 = e =>
{
    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("kurotato_weaponcombinsucceed"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnWeaponRefined, e.cS0)
};
KurotatoController.eZp = e =>
{
    KurotatoController.ZLv(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnPlayerDie)
};
KurotatoController.nSv = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetReChallengeCount(e.xpv, e.Bpv)
};
KurotatoController.CYv = e =>
{
    ModelManager_1.ModelManager.KurotatoModel.SetNextWaveType(e.UZ0, e.LZv), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.KurotatoOnNextWaveTypeUpdate)
};
//# sourceMappingURL=KurotatoController.js.map
