"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BattleTeamEnterFlow = void 0;
const Log_1 = require("../../../../Core/Common/Log");
MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityManager_1 = require("../../Activity/ActivityManager");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
InstanceDungeonController_1 = require("../../InstanceDungeon/InstanceDungeonController");
InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
TowerDefenceController_1 = require("../../TowerDefence/TowerDefenceController");
TowerController_1 = require("../../TowerDetailUi/TowerController");
FormationController_1 = require("../Controller/FormationController");
class BattleTeamEnterFlow
{
    static Execute(e)
    {
        var r = ModelManager_1.ModelManager.BattleTeamModel;
        o = r.OwnRoleCountInRoleSlot;
        0 === o ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoRole") : r.Context.IsInLimitRoleCount(o) ? r.Context.IsMultiInstanceDungeon ? r.IsLeaderSelf ? this.hOv(e) : this.lOv() : ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() ? this._Ov() : this.uOv(e) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("LimitCount")
    }
    static hOv(e)
    {
        var r = ModelManager_1.ModelManager.BattleTeamModel;
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching ? (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SetEditBattleTeamMatching(!1), e.RefreshConfirm(), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.SetMatchTeamMatchFlagRequest(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EditBattleTeamMatching)) : r.IsAllReady ? !r.HasSameRole || TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyssEditFormationState() || ModelManager_1.ModelManager.MultiMotorModel.CheckInMultiMotorEditFormationState() ? r.GetAllRoleCanAddToTeam().CanAdd ? r.IsAllRoleDie ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("AllRoleDie") : ModelManager_1.ModelManager.InstanceDungeonModel.MatchingPlayerCount() <= 2 ? r.Context.IsMatchingTeamLackConfirmBoxCanEnterInstance() ? ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(102)).FunctionMap.set(2, () =>
        {
            this.A4t()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)) : ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(new ConfirmBoxDefine_1.ConfirmBoxDataNew(269)) : this.A4t() : (e = r.Context.GetFightFormation().Content; r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(r)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("SameRole") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoReady")
    }
    static lOv()
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel;
        r = e.IsSelfReady;
        o = ModelManager_1.ModelManager.PlayerInfoModel.GetId();
        r || !e.HasSameRole || TowerDefenceController_1.TowerDefenseController.CheckInUiFlow() || ModelManager_1.ModelManager.DangoAbyssModel.CheckInAbyssEditFormationState() || ModelManager_1.ModelManager.MultiMotorModel.CheckInMultiMotorEditFormationState() ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D]玩家{PlayerId} 请求准备游戏,是否准备:{SelfIsReady}", ["{PlayerId}", o], ["{SelfIsReady}", !r]), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.MatchChangeReadyRequest(!r)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("SameRole")
    }
    static uOv(e)
    {
        var r, o;
        l = ModelManager_1.ModelManager.BattleTeamModel;
        l.IsAllReady ? l.HasSameRole ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("SameRole") : ControllerHolder_1.ControllerHolder.LordGymController.IsInLordGymDungeon() || ModelManager_1.ModelManager.TowerModel.IsOpenFloorFormation() || !l.IsAllRoleDie ? l.GetAllRoleCanAddToTeam().CanAdd ? ModelManager_1.ModelManager.WeeklyRogueModel.IsWeeklyRogueOpen() ? (r = ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_RogueWeekly); o = l.OwnRoleConfigIdList[0], r?.RogueWeeklyStartRequest(o)) : !e.CanUseSpecialTrialRole && l.HasSpecialTrialRole ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("EditBattleTeamForbidTrialRole") : this.$oh() : (r = l.Context.GetFightFormation().Content; o = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(r), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(o)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("AllRoleDie") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoReady")
    }
    static _Ov()
    {
        var e = ModelManager_1.ModelManager.BattleTeamModel;
        e.IsAllReady ? e.HasSameRole ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("SameRole") : e.GetAllRoleCanAddToTeam().CanAdd ? TowerController_1.TowerController.TowerStartRequest(ModelManager_1.ModelManager.TowerModel.CurrentSelectFloor, e.OwnRoleConfigIdList[0]) : (e = e.Context.GetFightFormation().Content; e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(e), ScrollingTipsController_1.ScrollingTipsController.ShowTipsByText(e)) : ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("NoReady")
    }
    static $oh()
    {
        var e, r;
        o = ModelManager_1.ModelManager.BattleTeamModel;
        o.NeedEntrance ? InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.ContinueEntranceFlow() : (o.NeedEntrance = !0; e = o.OwnRoleConfigIdList[0], o.IsFormTeleportAction ? (o.IsFormTeleportAction = !1, InstanceDungeonController_1.InstanceDungeonController.TeleportDungeonRequest(e)) : (r = o.FastReturnDungeonContext) ? (o.FastReturnDungeonContext = void 0, ControllerHolder_1.ControllerHolder.GeneralLogicTreeController.RequestFastReturnDungeon(r.TreeIncId, r.NodeId, r.IsContinue, e, () =>
        {})) : InstanceDungeonController_1.InstanceDungeonController.PrewarTeamFightRequest(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId, e, ModelManager_1.ModelManager.InstanceDungeonEntranceModel.EntranceId, 0, ModelManager_1.ModelManager.InstanceDungeonEntranceModel.TransitionOption, ModelManager_1.ModelManager.TowerDefenseModel.GetProtocolPhantomIdList(e)))
    }
    static A4t()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("Formation", 110, "[BattleTeam2D]队长{PlayerId} 请求进入副本", ["{PlayerId}", ModelManager_1.ModelManager.PlayerInfoModel.GetId()]), InstanceDungeonEntranceController_1.InstanceDungeonEntranceController.EnterMatchInstRequest().then(e =>
        {
            e && FormationController_1.FormationController.CloseBattleTeamView()
        }, () =>
        {})
    }
}
exports.BattleTeamEnterFlow = BattleTeamEnterFlow;
//# sourceMappingURL=BattleTeamEnterFlow.js.map
