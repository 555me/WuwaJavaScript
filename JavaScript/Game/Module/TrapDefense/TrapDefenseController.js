"use strict";
var _a;
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrapDefenseController = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
TDPlayerController_1 = require("../../KuroSimpleCombat/TD/TDPlayer/TDPlayerController");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
class TrapDefenseController extends UiControllerBase_1.UiControllerBase
{
    static OnRegisterNetEvent()
    {
        Net_1.Net.Register(24128; this.c9u), Net_1.Net.Register(19781; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "L7u", ["增益Buff全量更新通知", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoBdBuffAllUpdateNotify(e)
        }), Net_1.Net.Register(19873; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "I7u", ["增益Buff选择通知", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoBdBuffSelectUpdateNotify(e)
        }), Net_1.Net.Register(22819; e =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 70, "Wud", ["增益Buff获得更新通知", e]), ModelManager_1.ModelManager.TrapDefenseModel?.ProtoBdBuffGetUpdateNotify(e)
        }), Net_1.Net.Register(20737; this.KHc), Net_1.Net.Register(21495; this.XHc), Net_1.Net.Register(15885; this.WYc), Net_1.Net.Register(23303; this.QYc), Net_1.Net.Register(20769; this.gid), Net_1.Net.Register(22328; this.U0d)
    }
    static OnAddOpenViewCheckFunction()
    {
        UiManager_1.UiManager.AddOpenViewCheckFunction("TrapDefenseBuildingDevelopMainView", TrapDefenseController.tJc, "TrapDefenseController.CanOpenDevelopView")
    }
    static OnRemoveOpenViewCheckFunction()
    {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("TrapDefenseBuildingDevelopMainView", TrapDefenseController.tJc)
    }
    static OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(24128), Net_1.Net.UnRegister(19781), Net_1.Net.UnRegister(19873), Net_1.Net.UnRegister(20737), Net_1.Net.UnRegister(21495), Net_1.Net.UnRegister(15885), Net_1.Net.UnRegister(23303), Net_1.Net.UnRegister(20769), Net_1.Net.UnRegister(22328)
    }
    static OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseInventoryDataUpdate; this.emd)
    }
    static OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInstanceChange; this.jUc), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseInventoryDataUpdate; this.emd)
    }
    static RequestTrapDefenseUseItem(r)
    {
        var e = Protocol_1.Aki.Protocol.dZc.create();
        e.bzc = r, Net_1.Net.Call(15474, e; e =>
        {
            e && (e.Q4n === Protocol_1.Aki.Protocol.Q4n.Proto_TrapDefenseItemNotEnough ? Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseEvent", 10, "塔防尝试使用道具不足", ["ItemId", r]) : e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29696) : (e = ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.GetItemData(r)) && e.IsUseSkill && (TDPlayerController_1.TowerDefensePlayerController.PlayerDoSkill(e.SkillIndex), ModelManager_1.ModelManager.TrapDefenseModel?.BattleData.RefreshExploreSkillData()))
        })
    }
    static OpenOrganDevelop(e, o; r = 0; a = void 0)
    {
        e = {
            IsInDungeon: e,
            SelectedIndex: r,
            LevelData: a
        };
        UiManager_1.UiManager.OpenView("TrapDefenseBuildingDevelopMainView", e, (e, r) =>
        {
            e && o && o.AddChildViewById(r)
        })
    }
    static RequestTrapDefenseDevelopReset()
    {
        var e = Protocol_1.Aki.Protocol.iHc.create();
        e.w6n = ModelManager_1.ModelManager.TrapDefenseModel.GetActivityId(), Net_1.Net.Call(22047, e; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 29832) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TrapDefense_Building_Reset_Text"), ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.ResetAllOrgan(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnDevelopResetAll))
        })
    }
    static RequestTrapDefenseDevelopLevelUp(e)
    {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(e);
        r = {
            MachineType: e.MachineType,
            DataType: e.DataType,
            Level: e.Level + 1,
            Branch: e.Branch
        };
        r = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r);
        2 === e.MachineType ? TrapDefenseController.KYc(e.DataType, r) : TrapDefenseController.XYc(e.DataType, r)
    }
    static XYc(e, r)
    {
        var o = Protocol_1.Aki.Protocol.N9c.create();
        o.s5n = e, Net_1.Net.Call(25467, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 26108) : (ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.OnItemUpdate(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TowerDefense_Building_LevelUp"))
        })
    }
    static KYc(e, r)
    {
        var o = Protocol_1.Aki.Protocol.$9c.create();
        o.s5n = e, Net_1.Net.Call(28111, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19850) : (ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.OnItemUpdate(r), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TowerDefense_Building_LevelUp"))
        })
    }
    static RequestTrapDefenseDevelopResetOne(e)
    {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(e);
        r = {
            MachineType: e.MachineType,
            DataType: e.DataType,
            Level: 1,
            Branch: 0
        };
        r = ModelManager_1.ModelManager.TrapDefenseModel.ComposeMachineId(r);
        2 === e.MachineType ? TrapDefenseController.YYc(e.DataType, r) : TrapDefenseController.zYc(e.DataType, r)
    }
    static zYc(e, r)
    {
        var o = Protocol_1.Aki.Protocol.J9c.create();
        o.s5n = e, Net_1.Net.Call(19590, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23324) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TrapDefense_Building_Reset_Text"), ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.OnItemUpdate(r))
        })
    }
    static YYc(e, r)
    {
        var o = Protocol_1.Aki.Protocol.eHc.create();
        o.s5n = e, Net_1.Net.Call(21952, o; e =>
        {
            e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs ? ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 19164) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TrapDefense_Building_Reset_Text"), ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.OnItemUpdate(r))
        })
    }
    static async RequestTrapDefenseDevelopBranch(e)
    {
        var r = ModelManager_1.ModelManager.TrapDefenseModel.DecomposeMachineId(e);
        return 2 === r.MachineType ? TrapDefenseController.JYc(r.DataType, r.Branch, e) : TrapDefenseController.ZYc(r.DataType, r.Branch, e)
    }
    static async ZYc(e, r, o)
    {
        var a = Protocol_1.Aki.Protocol.j9c.create();
        e = (a.s5n = e; a.yHc = r, await Net_1.Net.CallAsync(25031, a));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27873) && (ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.OnItemUpdate(o), !0)
    }
    static async JYc(e, r, o)
    {
        var a = Protocol_1.Aki.Protocol.Q9c.create();
        e = (a.s5n = e; a.yHc = r, await Net_1.Net.CallAsync(22732, a));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18436) && (ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.OnItemUpdate(o), !0)
    }
    static OpenPauseView()
    {
        UiManager_1.UiManager.OpenView("TrapDefensePauseView")
    }
    static OpenTrapDefenseShopOpenTips(e)
    {
        e = {
            Callback: e
        };
        UiManager_1.UiManager.OpenView("TrapDefenseEventShopOpenTips", e)
    }
    static async OpenTrapDefenseTerrainChangeTips(e)
    {
        e = {
            Callback: e
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("TrapDefenseEventTerrainChangeTips", e)
    }
    static async OpenTrapDefenseBossComingTips(e)
    {
        e = {
            Callback: e
        };
        return void 0 !== await UiManager_1.UiManager.OpenViewAsync("TrapDefenseEventBossComingTips", e)
    }
    static OpenTrapDefenseRoundTips(e, r)
    {
        e = {
            Round: e,
            Callback: r
        };
        UiManager_1.UiManager.OpenView("TrapDefenseRoundTips", e)
    }
    static OpenTrapDefenseCountDownTips(e, r)
    {
        e = {
            CountDownTime: e,
            Callback: r
        };
        UiManager_1.UiManager.OpenView("TrapDefenseCountDownTips", e)
    }
    static async Gzu(e)
    {
        const r = new CustomPromise_1.CustomPromise;
        this.OpenTrapDefenseCountDownTips(e, () =>
        {
            r.SetResult()
        }), await r.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseEvent", 10, "挑战倒计时结束")
    }
    static async Fzu()
    {
        const e = new CustomPromise_1.CustomPromise;
        var r = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.GetBatch();
        this.OpenTrapDefenseRoundTips(r, () =>
        {
            e.SetResult()
        }), await e.Promise, Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseEvent", 10, "波次提醒结束")
    }
    static async YHc(e)
    {
        await this.Gzu(e), await this.Fzu()
    }
    static async StartChallengeRoundTips()
    {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.BattleData.PreviewCountDown;
        await ControllerHolder_1.ControllerHolder.TrapDefenseController.YHc(e)
    }
    static RefreshTrapDefenseMainView()
    {
        var e = UiManager_1.UiManager.GetViewByName("CommonGameMainView");
        e && (e = e.OpenParam) && e.RefreshSelectPanel()
    }
    static async RequestBdBuffSelect(e)
    {
        var r = Protocol_1.Aki.Protocol.R7u.create();
        e = (r.P7u = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "R7u", ["", r]), await Net_1.Net.CallAsync(24548, r));
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "w7u", ["", e]), !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 26363)
    }
    static async RequestBdBuffRefresh()
    {
        var e = Protocol_1.Aki.Protocol.T7u.create();
        e = (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "T7u", ["", e]), await Net_1.Net.CallAsync(24979, e));
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Morale", 70, "b7u", ["", e]), !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18861) && (ModelManager_1.ModelManager.TrapDefenseModel?.ProtoBdBuffRefreshResponse(e), !0)
    }
    static async RequestChallenge(e; r = !1)
    {
        var o = e.Config.InstId;
        a = ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? [];
        t = new Protocol_1.Aki.Protocol.BVu;
        return t.v9n = e.Id;
        t.Wod = !r;
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.BVu = t, ModelManager_1.ModelManager.TrapDefenseModel?.BattleData.SetHasStartAkEvent(!1), ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(o, a, 0, 0)
    }
    static async RequestTrapDefenseChallengeQuit(e)
    {
        var r = Protocol_1.Aki.Protocol.Y9c.create();
        e = (AudioSystem_1.AudioSystem.ExecuteAction("play_2_6_tower_defence_music_ingame", 0); r.eou = e, await Net_1.Net.CallAsync(21544, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17168)
    }
    static async RequestTrapDefenseSlotUpdate(e)
    {
        var r = Protocol_1.Aki.Protocol.sHc.create();
        e = (r.q6n = e, await Net_1.Net.CallAsync(28709, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28701)
    }
    static async RequestTrapDefenseCurChallengeInfo()
    {
        var e = Protocol_1.Aki.Protocol.qld.create();
        e = await Net_1.Net.CallAsync(21853, e);
        return ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 21666) ? 0 : e?.j6n.length ?? 0
    }
    static async RequestTrapDefenseRewardClaim(e)
    {
        var r = Protocol_1.Aki.Protocol.O9c.create();
        e = (r.BVn = e, await Net_1.Net.CallAsync(16596, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23614)
    }
    static async RequestTrapDefenseSpecialRewardClaim(e)
    {
        var r = Protocol_1.Aki.Protocol.G9c.create();
        e = (r.BVn = [e], await Net_1.Net.CallAsync(26706, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 27895)
    }
    static async RequestTrapDefenseTechUnlock(e)
    {
        var r = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.NodeIdMap.get(e);
        return !(!r || !ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.CanNodeAfford(r) || ((r = Protocol_1.Aki.Protocol.B9c.create()).s5n = e; e = await Net_1.Net.CallAsync(16699, r), ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17959)) || (ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("TrapDefenseTalentNodeUpgradeTips"), 0))
    }
    static async RequestTrapDefenseShopRefresh()
    {
        var e;
        return !(ModelManager_1.ModelManager.TrapDefenseModel.ShopData.RemainingRefreshCount <= 0 || (e = Protocol_1.Aki.Protocol.fzc.create(); e = await Net_1.Net.CallAsync(20648, e), ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 18538)) || (ModelManager_1.ModelManager.TrapDefenseModel.ProtoShopRefreshResponse(e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TrapDefenseShopRefreshSuccess"), 0))
    }
    static async RequestTrapDefenseShopPurchase(e, r; o = 1)
    {
        var a = Protocol_1.Aki.Protocol.Czc.create();
        o = (0 === r ? (a.bzc = e; a.Nzc = "bzc"; a.PJc = o) : 1 === r && (a.Pzc = e; a.Nzc = "Pzc"; a.PJc = 1), await Net_1.Net.CallAsync(19293, a));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(o, 20221) && (void 0 !== o?.Q4n && (ModelManager_1.ModelManager.TrapDefenseModel.ProtoShopPurchaseResponse(o.A8s, e), ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("TrapDefenseShopPurchaseSuccess")), !0)
    }
    static UpdateEnemyPositions()
    {
        var e = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.GetEntityPositions();
        ModelManager_1.ModelManager.TrapDefenseModel.MapData.UpdateEnemyPositions(e ?? [])
    }
    static ChangeMap(e)
    {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseEvent", 87, "TrapDefenseController:ChangeMap", ["mapId: ", e]), ModelManager_1.ModelManager.TrapDefenseModel.MapData.ChangeMap(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseMapChanged, e)
    }
}
exports.TrapDefenseController = TrapDefenseController, (_a = TrapDefenseController).ResultNotifyCache = void 0;
TrapDefenseController.IsActivityInited = !1;
TrapDefenseController.gid = e =>
{
    ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.UpdateItemData(e.zxs)
};
TrapDefenseController.tJc = (e, r) =>
{
    return !r.IsInDungeon || ModelManager_1.ModelManager.TrapDefenseModel.BattleData.IsCanBuildMachine
};
TrapDefenseController.WYc = e =>
{
    ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.UpdateDevelopInfo(e)
};
TrapDefenseController.OpenDefenseChallengeResultView = (e, r) =>
{
    e = {
        Notify: e,
        NeedShowViewAnim: r
    };
    AudioSystem_1.AudioSystem.ExecuteAction("play_2_6_tower_defence_music_ingame", 0), UiManager_1.UiManager.OpenView("TrapDefenseResultView", e)
};
TrapDefenseController.QYc = e =>
{
    TrapDefenseController.IsActivityInited ? TrapDefenseController.OpenDefenseChallengeResultView(e, !1) : TrapDefenseController.ResultNotifyCache = e
};
TrapDefenseController.KHc = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseBattle", 10, "怪物连击通知", ["连击数", e.pjc]), ModelManager_1.ModelManager.TrapDefenseModel.BattleData.SetComboNum(e.pjc)
};
TrapDefenseController.XHc = e =>
{
    Log_1.Log.CheckInfo() && Log_1.Log.Info("TowerDefenseBattle", 10, "怪物波次结束通知", ["倒计时", e.Cjc]), _a.YHc(e.Cjc)
};
TrapDefenseController.c9u = e =>
{
    ModelManager_1.ModelManager.TrapDefenseModel?.BattleData.SetBehaviorTreeVar(e.i9u), ModelManager_1.ModelManager.TrapDefenseModel?.BattleData.SetTechParamMapVar(e.fHc?.C6n), ModelManager_1.ModelManager.TrapDefenseModel?.ViewModelBuildingDevelop.InitInBattle(e), ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData.UpdateItemData(e.zxs), e.Psm && _a.ChangeMap(e.Psm), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseOnSystemInfoNotify)
};
TrapDefenseController.U0d = e =>
{
    e = e.DEs;
    ModelManager_1.ModelManager.TrapDefenseModel.ViewModelBuildingDevelop.UploadSlotChangeByNotify(e)
};
TrapDefenseController.jUc = (e, r) =>
{
    r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(r);
    r && 37 === r.InstSubType ? ControllerHolder_1.ControllerHolder.SkillButtonUiController.AddEventInterface(ModelManager_1.ModelManager.TrapDefenseModel.BattleData) : ControllerHolder_1.ControllerHolder.SkillButtonUiController.RemoveEventInterface(ModelManager_1.ModelManager.TrapDefenseModel.BattleData)
};
TrapDefenseController.emd = () =>
{
    ModelManager_1.ModelManager.TrapDefenseModel.BattleData.RefreshExploreSkillData()
};
//# sourceMappingURL=TrapDefenseController.js.map
