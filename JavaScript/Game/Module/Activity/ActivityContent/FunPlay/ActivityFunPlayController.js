"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityFunPlayController = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
Net_1 = require("../../../../../Core/Net/Net");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivityFunPlayData_1 = require("./ActivityFunPlayData");
ActivitySubViewFunPlay_1 = require("./ActivitySubViewFunPlay");
class ActivityFunPlayController extends ActivityControllerBase_1.ActivityControllerBase
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.dsd = e =>
        {
            e.J$c.forEach(e =>
            {
                ModelManager_1.ModelManager.ActivityFunPlayModel?.UpdateChallengeData(e)
            }), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ActivityFunPlayInfoRefresh)
        }
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_ActivityInterestMain"
    }
    OnCreateSubPageComponent(e)
    {
        return new ActivitySubViewFunPlay_1.ActivitySubViewFunPlay
    }
    OnCreateActivityData(e)
    {
        return this.Data = new ActivityFunPlayData_1.ActivityFunPlayData;
        this.Data
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(29602; this.dsd)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(29602)
    }
    ChallengeAwardRequest(e)
    {
        var t = new Protocol_1.Aki.Protocol.W$c;
        t.e8n = e, Net_1.Net.Call(23926, t; e =>
        {
            e ? e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 23926) : Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 88, "领取奖励回包为空")
        })
    }
    async RequestEnterChallengeAsync(e)
    {
        var t, r;
        n = ConfigManager_1.ConfigManager.ActivityFunPlayConfig.GetFunPlayActivityChallenge(e);
        n ? (t = {
            e8n: e
        }; r = this.Tfy(n.InstId), Log_1.Log.CheckInfo() && Log_1.Log.Info("ActivityFunPlay", 88, "进入趣味活动副本", ["挑战id", e]); ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.tWc = t, await ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(n.InstId, r, 0, 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 88, "找不到对应的趣味活动挑战配置")
    }
    Tfy(e)
    {
        e = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e);
        if (e)
        {
            var t = e.TrialRoleFormation;
            if (t)
            {
                t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetTrialRoleConfig(t);
                if (t)
                {
                    var r = 0 < t.MaleFormation.length && 0 < t.FemaleFormation.length;
                    if (t.OnlyTrial && r) return []
                }
            }
            t = ConfigManager_1.ConfigManager.EditBattleTeamConfig.GetFightFormationConfig(e.FightFormationId)?.AutoRole;
            if (t && 0 < t.length)
            {
                var n = [];
                for (const i of t) n.push(ConfigManager_1.ConfigManager.RoleConfig.GetTrialRoleIdConfigByGroupId(i));
                return n
            }
        }
        return ModelManager_1.ModelManager.EditFormationModel.GetCurrentFormationData?.GetRoleIdList ?? []
    }
    async OpenActivityFunPlayView()
    {
        let e = void 0;
        for (const r of ModelManager_1.ModelManager.ActivityModel.GetAllActivityMap().values())
            if (r.Type === Protocol_1.Aki.Protocol.uks.Proto_FunPlay)
            {
                var t = r;
                e = t;
                break
            } return !!e && !!await UiManager_1.UiManager.OpenViewAsync("ActivityFunPlayView", e)
    }
}
exports.ActivityFunPlayController = ActivityFunPlayController;
//# sourceMappingURL=ActivityFunPlayController.js.map
