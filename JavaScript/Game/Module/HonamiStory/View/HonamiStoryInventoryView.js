"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryInventoryView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    CalabashTabItem_1 = require("../../Calabash/New/CalabashTabItem"),
    CommonTabComponentData_1 = require("../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../../Common/TabComponent/TabViewComponent");
class HonamiStoryInventoryView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yvt = void 0, this.lqe = void 0, this.Tvt = void 0, this.fqe = e =>
            new CalabashTabItem_1.CalabashTabItem, this.pqe = e => {
                var a = this.yvt[e],
                    o = a.ChildViewName,
                    e = this.lqe.GetTabItemByIndex(e);
                this.Tvt.ToggleCallBack(a, o, e)
            }, this.xli = () => {
                this.g1c() || this.CloseMe()
            }, this.yqe = e => {
                e = ModelManager_1.ModelManager.CalabashModel.GetViewTabList()[e];
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("HonamiStoryBackpackView"),
            this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(1)), await Promise.all([this.zDn()])
    }
    OnBeforeShow() {
        this.lqe?.SelectToggleByIndex(0, !0)
    }
    async zDn() {
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.fqe, this.pqe, this.yqe);
        this.lqe = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), e, this.xli),
            await this.lqe.RefreshTabItemByLengthAsync(1)
    }
    g1c() {
        return !1
    }
}
exports.HonamiStoryInventoryView = HonamiStoryInventoryView;
//# sourceMappingURL=HonamiStoryInventoryView.js.map
