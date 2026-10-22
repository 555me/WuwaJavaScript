"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeQuestRewardView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeQuestRewardItem_1 = require("./RoverlikeQuestRewardItem");
class RoverlikeQuestRewardView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qyi = void 0;
        this.OOe = void 0;
        this.VOe = () => new RoverlikeQuestRewardItem_1.RoverlikeQuestRewardItem;
        this.fay = () =>
        {
            this.Og()
        };
        this.y5y = () =>
        {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
            !e || (e = (ConfigManager_1.ConfigManager.RoverlikeConfig?.GetActivityParamConfig(e.Id))?.TaskCoreReward ?? 0) <= 0 || ControllerHolder_1.ControllerHolder.ItemController.OpenTitleTipsByItemId(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [3, UE.UIText], [4, UE.UIText], [5, UE.UIButtonComponent]];
        this.BtnBindInfo = [[5;
this.y5y]]
    }
    OnStart()
    {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(() =>
        {
            this.CloseMe()
        });
        this.OOe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(1); this.VOe)
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoverlikeQuestTaskUpdate; this.fay)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoverlikeQuestTaskUpdate; this.fay)
    }
    OnBeforeShow()
    {
        this.Og()
    }
    Og()
    {
        var e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData();
        e && (e = e.QuestData.GetSortedTaskIdList(); this.OOe.RefreshByData(e); this.OOe.PlayTurnAnimation(); this.bMy(); this.Nqe())
    }
    bMy()
    {
        var e;
        r = this.GetText(3);
        r && ((e = ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()) ? ([, e] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(e); r.SetText(e)) : r.SetText(""))
    }
    Nqe()
    {
        var e = this.GetText(4);
        e && e.SetUIActive(!1)
    }
}
exports.RoverlikeQuestRewardView = RoverlikeQuestRewardView;
//# sourceMappingURL=RoverlikeQuestRewardView.js.map
