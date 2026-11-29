"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeQuestRewardItem = void 0;
const UE = require("ue");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ButtonItem_1 = require("../../../../../Common/Button/ButtonItem");
CommonItemSmallItemGrid_1 = require("../../../../../Common/ItemGrid/CommonItemSmallItemGrid");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeController_1 = require("../../RoverlikeController");
class RoverlikeQuestRewardItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.BOe = 0;
        this.t6S = !1;
        this.T8e = void 0;
        this.AXf = void 0;
        this.rOe = () =>
        {
            var t = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
            return t.ShowReceivedCallBack = () => this.t6S, t
        };
        this.Fy1 = () =>
        {
            var t = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.QuestData.GetAllTakeableTaskIds() ?? [];
            0 !== t.length && RoverlikeController_1.RoverlikeController.RequestTaskRewardTake(t)
        };
        this.Wpa = () =>
        {}
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIText], [5, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[0;
this.Wpa]]
    }
    OnStart()
    {
        this.T8e = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(5); this.rOe);
        this.AXf = new ButtonItem_1.ButtonItem(this.GetItem(7));
        this.AXf.SetFunction(this.Fy1)
    }
    Refresh(t, e, r)
    {
        this.BOe = t;
        var i, o, s;
        t = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.QuestData.GetTask(this.BOe);
        l = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRewardConfig(this.BOe);
        t && l && (i = t.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken; o = t.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish; s = t.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning; this.t6S = i, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), l.Name); this.GetText(8)?.SetText(t.lMs + "/" + t.j6n); t = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(l.DropId); this.T8e.RefreshByData(t), (l = this.GetText(4)) && (l.useChangeColor = i; l.outlineSize = i ? 0 : 3), (t = this.GetText(8)) && (t.useChangeColor = i); this.GetSprite(2)?.SetUIActive(i); this.GetItem(3)?.SetUIActive(i); this.AXf?.SetUiActive(o); this.AXf?.SetRedDotVisible(o); this.GetText(1)?.SetUIActive(s); this.GetButton(0)?.RootUIComp.SetUIActive(!1))
    }
    Clear()
    {
        this.T8e?.RefreshByData([])
    }
    GetKey(t)
    {
        return t
    }
}
exports.RoverlikeQuestRewardItem = RoverlikeQuestRewardItem;
//# sourceMappingURL=RoverlikeQuestRewardItem.js.map
