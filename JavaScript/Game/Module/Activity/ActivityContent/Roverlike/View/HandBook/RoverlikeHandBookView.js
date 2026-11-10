"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeHandBookView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
CommonTabComponentData_1 = require("../../../../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../../../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../../../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../../../../Common/TabComponent/TabComponentWithCaptionItem");
TabViewComponent_1 = require("../../../../../Common/TabComponent/TabViewComponent");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeTabItem_1 = require("./TabView/RoverlikeTabItem");
class RoverlikeHandBookView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Ivt = void 0;
        this.Tvt = void 0;
        this.yvt = [];
        this.rmo = void 0;
        this.R6e = (e, t) => new RoverlikeTabItem_1.RoverlikeTabItem;
        this.yqe = e =>
        {
            e = this.yvt[e];
            return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e.TabName))
        };
        this.pqe = e =>
        {
            var t = this.yvt[e];
            i = t.ChildViewName;
            e = this.Ivt.GetTabItemByIndex(e);
            this.Tvt.ToggleCallBack(t, i, e);
            this.rmo = i
        };
        this.wNe = e =>
        {
            e === this.CNe?.Id && this.rZy()
        };
        this.TIc = () =>
        {
            this.CloseMe()
        }
    }
    get CNe()
    {
        return ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    async OnBeforeStartAsync()
    {
        var e = this.OpenParam;
        e && (this.rmo = e);
        this.qvt(), await this.RIc();
        this.rZy()
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RefreshCommonActivityRedDot; this.wNe)
    }
    OnBeforeDestroy()
    {}
    qvt()
    {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.R6e; this.pqe; this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), e; this.TIc);
        this.Ivt.SetHelpButtonShowState(!1);
        this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(1))
    }
    async RIc()
    {
        var e = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("RoverlikeHandBookView");
        e = (this.yvt = e; this.Ivt.CreateTabItemDataByLength(this.yvt.length));
        await this.Ivt.RefreshTabItemAsync(e);
        let t = 0;
        for (let e = 0; e < this.yvt.length; e++)
            if (this.yvt[e].ChildViewName === this.rmo)
            {
                t = e;
                break
            } this.Ivt.SelectToggleByIndex(t, !0)
    }
    rZy()
    {
        for (let e = 0; e < this.yvt.length; e++) this.Ivt.GetTabItemByIndex(e)?.SetRedDotState(this.oZy(this.yvt[e].ChildViewName))
    }
    oZy(e)
    {
        var t = this.CNe;
        return !!t && "RoverlikeOutsideBlessTabView" === e && 0 < t.GetNewUnlockedBlessIds().size
    }
}
exports.RoverlikeHandBookView = RoverlikeHandBookView;
//# sourceMappingURL=RoverlikeHandBookView.js.map
