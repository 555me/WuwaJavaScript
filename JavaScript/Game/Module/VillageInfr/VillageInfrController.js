"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VillageInfrController = void 0;
const Protocol_1 = require("../../../Core/Define/Net/Protocol");
Net_1 = require("../../../Core/Net/Net");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerBase_1 = require("../Activity/ActivityControllerBase");
VillageInfrActivityData_1 = require("./Data/VillageInfrActivityData");
VillageInfrActivityMainView_1 = require("./View/Activity/VillageInfrActivityMainView");
class VillageInfrController extends ActivityControllerBase_1.ActivityControllerBase
{
    OnOpenView(e)
    {
        var e = e?.GetPreGuideQuestIds() ?? [];
        !(0 < e.length) || (e = e[0], ModelManager_1.ModelManager.QuestNewModel.CheckQuestFinished(e)) ? VillageInfrController.OpenVillageInfrMainView(): UiManager_1.UiManager.OpenView("QuestView", e)
    }
    OnGetActivityResource(e)
    {
        return "UiItem_VillageInfrActivityMain"
    }
    OnCreateSubPageComponent(e)
    {
        return new VillageInfrActivityMainView_1.VillageInfrActivityMainView
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnCreateActivityData(e)
    {
        var r = new VillageInfrActivityData_1.VillageInfrActivityData;
        return ModelManager_1.ModelManager.VillageInfrModel.SetActivityData(r), r
    }
    OnRegisterNetEvent()
    {
        Net_1.Net.Register(25674, VillageInfrController.Ymf), Net_1.Net.Register(18256, VillageInfrController.y9C), Net_1.Net.Register(19871, VillageInfrController.S9C), Net_1.Net.Register(21303, VillageInfrController.qdp), Net_1.Net.Register(25707, VillageInfrController.K$p)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(25674), Net_1.Net.UnRegister(18256), Net_1.Net.UnRegister(19871), Net_1.Net.UnRegister(21303), Net_1.Net.UnRegister(25707)
    }
    OnAddEvents()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnAddCommonItem, VillageInfrController.KCi), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountRefresh, VillageInfrController.qdi)
    }
    OnRemoveEvents()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnAddCommonItem, VillageInfrController.KCi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountRefresh, VillageInfrController.qdi)
    }
    static async RequestInfrV2Info()
    {
        var e = Protocol_1.Aki.Protocol.V5C.create();
        e = await Net_1.Net.CallAsync(24789, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 24146) && (ModelManager_1.ModelManager.VillageInfrModel.SetData(e.F3m), !0)
    }
    static async RequestInfrV2LevelUp()
    {
        var e = Protocol_1.Aki.Protocol.j5C.create();
        e = await Net_1.Net.CallAsync(19690, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 28670)
    }
    static async RequestInfrV2TreeBuild(e)
    {
        var r = Protocol_1.Aki.Protocol.W5C.create();
        e = (r.s5n = e, await Net_1.Net.CallAsync(23565, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23599)
    }
    static async RequestInfrV2ManualSwitchTraceTree(e)
    {
        var r = Protocol_1.Aki.Protocol.X5C.create();
        r = (r.fcf = e, await Net_1.Net.CallAsync(21894, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 18555) && (ModelManager_1.ModelManager.VillageInfrModel.SetTraceTreeId(e), !0)
    }
    static async RequestInfrV2ManualCancelTraceTree()
    {
        var e = Protocol_1.Aki.Protocol.z5C.create();
        e = await Net_1.Net.CallAsync(25689, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 29512)
    }
    static async RequestInfrV2ScoreReward()
    {
        var e;
        r = ModelManager_1.ModelManager.VillageInfrModel.GetCanReceiveScoreRewardIds();
        return 0 !== r.length && ((e = Protocol_1.Aki.Protocol.t8C.create()).yfg = r, !!(e = await Net_1.Net.CallAsync(24975, e))) && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 29070), !1) : (ModelManager_1.ModelManager.VillageInfrModel.AddScoreRewardData(r), !0))
    }
    static async RequestInfrV2TaskReward(e)
    {
        var r = Protocol_1.Aki.Protocol.r8C.create();
        r = (r.B6n = e, await Net_1.Net.CallAsync(25984, r));
        return !!r && (r.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.G9n, 18475), !1) : (ModelManager_1.ModelManager.VillageInfrModel.SetTaskReceive(e), !0))
    }
    static async OpenVillageInfrMainView(e)
    {
        return UiManager_1.UiManager.OpenViewAsync("VillageInfrMainView", e)
    }
    static async OpenVillageInfrWorldBuildViewAsync(e, r, t)
    {
        e = {
            SelectType: e,
            SelectId: r,
            UiCameraName: t
        };
        return UiManager_1.UiManager.OpenViewAsync("VillageInfrWorldBuildView", e)
    }
}(exports.VillageInfrController = VillageInfrController).K$p = e =>
{
    ModelManager_1.ModelManager.VillageInfrModel.SetData(e.F3m)
};
VillageInfrController.Ymf = e =>
{
    ModelManager_1.ModelManager.VillageInfrModel.UpdateActivityTask(e.vlu)
};
VillageInfrController.y9C = e =>
{
    ModelManager_1.ModelManager.VillageInfrModel.SetAllTreeData(e.$Es)
};
VillageInfrController.S9C = e =>
{
    ModelManager_1.ModelManager.VillageInfrModel.SetVillageData(e.j3m)
};
VillageInfrController.qdp = e =>
{
    ModelManager_1.ModelManager.VillageInfrModel.SetAllTreeFinishConditionData(e.Jsp)
};
VillageInfrController.KCi = (e, r) =>
{
    ModelManager_1.ModelManager.VillageInfrModel.CanShowNewTip(e.s5n, e.m9n) && (e = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeIdByItemId(e.s5n), ModelManager_1.ModelManager.ItemModel.PushWaitVillageInfrTree(e))
};
VillageInfrController.qdi = (e, r, t) =>
{
    ModelManager_1.ModelManager.VillageInfrModel.CanShowNewTip(e.s5n, r - t) && (r = ConfigManager_1.ConfigManager.VillageInfrConfig.GetTreeIdByItemId(e.s5n), ModelManager_1.ModelManager.ItemModel.PushWaitVillageInfrTree(r))
};
//# sourceMappingURL=VillageInfrController.js.map
