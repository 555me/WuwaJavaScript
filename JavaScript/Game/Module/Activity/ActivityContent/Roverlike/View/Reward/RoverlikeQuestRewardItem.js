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
        this.T8e = void 0;
        this.AXf = void 0;
        this.rOe = () => new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.Fy1 = () =>
        {
            var e = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.QuestData.GetAllTakeableTaskIds() ?? [];
            0 !== e.length && RoverlikeController_1.RoverlikeController.RequestTaskRewardTake(e)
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
    Refresh(e, t, r)
    {
        this.BOe = e;
        var i, o;
        e = (ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData())?.QuestData.GetTask(this.BOe);
        l = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRewardConfig(this.BOe);
        e && l && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), l.Name); this.GetText(8)?.SetText(e.lMs + "/" + e.j6n); l = ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(l.DropId); this.T8e.RefreshByData(l); l = e.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskTaken; i = e.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskFinish; e = e.H6n === Protocol_1.Aki.Protocol.Bwu.Proto_ConditionTaskRunning, (o = this.GetText(4)) && (o.useChangeColor = l; o.outlineSize = l ? 0 : 3), (o = this.GetText(8)) && (o.useChangeColor = l); this.GetSprite(2)?.SetUIActive(l); this.GetItem(3)?.SetUIActive(l); this.AXf?.SetUiActive(i); this.AXf?.SetRedDotVisible(i); this.GetText(1)?.SetUIActive(e); this.GetButton(0)?.RootUIComp.SetUIActive(!1))
    }
    Clear()
    {
        this.T8e?.RefreshByData([])
    }
    GetKey(e)
    {
        return e
    }
}
exports.RoverlikeQuestRewardItem = RoverlikeQuestRewardItem;
//# sourceMappingURL=RoverlikeQuestRewardItem.js.map
