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
        Net_1.Net.Register(25252, VillageInfrController.Ymf), Net_1.Net.Register(19227, VillageInfrController.y9C), Net_1.Net.Register(27039, VillageInfrController.S9C), Net_1.Net.Register(19222, VillageInfrController.qdp), Net_1.Net.Register(22961, VillageInfrController.K$p)
    }
    OnUnRegisterNetEvent()
    {
        Net_1.Net.UnRegister(25252), Net_1.Net.UnRegister(19227), Net_1.Net.UnRegister(27039), Net_1.Net.UnRegister(19222), Net_1.Net.UnRegister(22961)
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
        e = await Net_1.Net.CallAsync(18838, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 20159) && (ModelManager_1.ModelManager.VillageInfrModel.SetData(e.F3m), !0)
    }
    static async RequestInfrV2LevelUp()
    {
        var e = Protocol_1.Aki.Protocol.j5C.create();
        e = await Net_1.Net.CallAsync(22307, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 25261)
    }
    static async RequestInfrV2TreeBuild(e)
    {
        var r = Protocol_1.Aki.Protocol.W5C.create();
        e = (r.s5n = e, await Net_1.Net.CallAsync(27216, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 23090)
    }
    static async RequestInfrV2ManualSwitchTraceTree(e)
    {
        var r = Protocol_1.Aki.Protocol.X5C.create();
        r = (r.fcf = e, await Net_1.Net.CallAsync(18557, r));
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(r, 24053) && (ModelManager_1.ModelManager.VillageInfrModel.SetTraceTreeId(e), !0)
    }
    static async RequestInfrV2ManualCancelTraceTree()
    {
        var e = Protocol_1.Aki.Protocol.z5C.create();
        e = await Net_1.Net.CallAsync(21026, e);
        return !ControllerHolder_1.ControllerHolder.ErrorCodeController.CheckErrorCode(e, 17509)
    }
    static async RequestInfrV2ScoreReward()
    {
        var e;
        r = ModelManager_1.ModelManager.VillageInfrModel.GetCanReceiveScoreRewardIds();
        return 0 !== r.length && ((e = Protocol_1.Aki.Protocol.t8C.create()).yfg = r, !!(e = await Net_1.Net.CallAsync(27125, e))) && (e.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(e.G9n, 21783), !1) : (ModelManager_1.ModelManager.VillageInfrModel.AddScoreRewardData(r), !0))
    }
    static async RequestInfrV2TaskReward(e)
    {
        var r = Protocol_1.Aki.Protocol.r8C.create();
        r = (r.B6n = e, await Net_1.Net.CallAsync(27811, r));
        return !!r && (r.G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(r.G9n, 25721), !1) : (ModelManager_1.ModelManager.VillageInfrModel.SetTaskReceive(e), !0))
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
