"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FlagChallengeController = void 0;
const Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiControllerBase_1 = require("../../Ui/Base/UiControllerBase");
UiManager_1 = require("../../Ui/UiManager");
FlagChallengeUtils_1 = require("./FlagChallengeUtils");
class FlagChallengeController extends UiControllerBase_1.UiControllerBase
{
    static OnAddEvents()
    {
        Net_1.Net.Register(17747; this.Pou), Net_1.Net.Register(15056; this.GaC), Net_1.Net.Register(23830; this.FaC), Net_1.Net.Register(17390; this.NaC), Net_1.Net.Register(28693; this.ZMC)
    }
    static OnRemoveEvents()
    {
        Net_1.Net.UnRegister(17747), Net_1.Net.UnRegister(15056), Net_1.Net.UnRegister(23830), Net_1.Net.UnRegister(17390), Net_1.Net.UnRegister(28693)
    }
    static RequestFlagChallengeReward(e, l)
    {
        var a = Protocol_1.Aki.Protocol.A2g.create();
        a.w6n = e, a.$2g = l, Net_1.Net.Call(21551, a; e =>
        {
            e && e.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 16460)
        })
    }
    static RequestChallenge(e, l, a)
    {
        var t = new Protocol_1.Aki.Protocol.Q2g;
        t.W2g = l;
        ModelManager_1.ModelManager.InstanceDungeonModel.InstanceEnterContentText.Q2g = t, ControllerHolder_1.ControllerHolder.InstanceDungeonController.PrewarTeamFightRequest(e, a, 0, 0)
    }
    static OpenFlagChallengeMainView(e, l)
    {
        var a = ModelManager_1.ModelManager.ActivityModel.GetActivityById(e);
        l && ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(e)?.SetMainViewSelectLevelId(l), UiManager_1.UiManager.OpenView("FlagChallengeMainView", a)
    }
    static OpenFlagChallengeTaskView(e)
    {
        UiManager_1.UiManager.OpenView("FlagChallengeRewardView", e)
    }
    static OpenFlagChallengeSelectRoleView(e, l, a)
    {
        e = {
            ActivityId: e,
            LevelId: l,
            StrongholdId: a
        };
        UiManager_1.UiManager.OpenView("FlagChallengeSelectRoleView", e)
    }
    static OpenFlagChallengeAreaDetailView(e, l, a, t)
    {
        e = {
            ActivityId: e,
            LevelId: l,
            AreaId: a,
            StrongholdId: t
        };
        UiManager_1.UiManager.OpenView("FlagChallengeAreaDetailView", e)
    }
    static OpenFlagChallengeBuffView(e, l)
    {
        e = {
            ActivityId: e,
            BuffId: l
        };
        UiManager_1.UiManager.OpenView("FlagChallengeBuffView", e)
    }
    static OpenBuffActiveTipsView(e)
    {
        e = {
            ActivityId: e
        };
        UiManager_1.UiManager.OpenView("FlagChallengeBuffActiveTips", e)
    }
}(exports.FlagChallengeController = FlagChallengeController).Pou = e =>
{
    e = e.nAu;
    ModelManager_1.ModelManager.FlagChallengeModel.UpdateTaskData(e);
    const l = new Set;
    e.forEach(e =>
    {
        e = ConfigManager_1.ConfigManager.FlagChallengeConfig.GetTaskConfig(e.s5n);
        e && l.add(e.ActivityId)
    }), l.forEach(e =>
    {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeTaskUpdate, e)
    })
};
FlagChallengeController.GaC = e =>
{
    ModelManager_1.ModelManager.FlagChallengeModel.UpdateLevelData(e.O2g), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeUpdateLevelData)
};
FlagChallengeController.FaC = e =>
{
    const t = ModelManager_1.ModelManager.FlagChallengeModel;
    var l = [];
    for (const n of e.G2g)
    {
        var a = t.GetStrongholdData(n.s5n);
        a && !a.IsPass && n.JX_ && l.push(a.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 99, "据点更新通知", ["Id", n.s5n], ["IsPass", n.JX_])
    }
    t.UpdateStrongholdData(e.G2g), l.forEach(e =>
    {
        var l = FlagChallengeUtils_1.FlagChallengeUtils.GetStrongholdActivityId(e);
        l = t.GetFlagChallengeData(l);
        a = l.GetStrongholdData(e);
        l.IsAreaAllBossStrongholdPass(a.StrongholdConfig.AreaId) && !a.IsBossStronghold() || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeStrongholdOccupied, e)
    })
};
FlagChallengeController.NaC = e =>
{
    var l = e.q2g;
    l && (ModelManager_1.ModelManager.FlagChallengeModel.UpdateRoleLevelData(e.w6n, l), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnFlagChallengeFixedRoleLevelUpdate, e.w6n, l.F2g, l.N2g), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("FlagChallenge", 99, "固定等级更新通知", ["ActivityId", e.w6n], ["Level", l.F2g], ["Exp", l.N2g])
};
FlagChallengeController.ZMC = e =>
{
    e = e.vvC;
    Log_1.Log.CheckDebug() && Log_1.Log.Debug("FlagChallenge", 99, "传送点解锁通知", ["传送点ID", e]), ModelManager_1.ModelManager.FlagChallengeModel.UpdateTeleportData(e)
};
//# sourceMappingURL=FlagChallengeController.js.map
