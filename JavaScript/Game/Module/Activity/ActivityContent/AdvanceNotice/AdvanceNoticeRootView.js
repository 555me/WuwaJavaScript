"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AdvanceNoticeRootView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    ActivityCommonDefine_1 = require("../../ActivityCommonDefine"),
    AdvanceNoticeDefine_1 = require("./AdvanceNoticeDefine"),
    AdvanceNoticeSwitchComponent_1 = require("./AdvanceNoticeSwitchComponent"),
    AdvanceNoticeTabItem_1 = require("./AdvanceNoticeTabItem");
class AdvanceNoticeRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ViewModel = void 0, this.TabComponent = void 0, this.TabViewComponent =
            void 0, this.AdvanceNoticeSwitchComponent = void 0, this.HasTabScrollFirstLateUpdate = !1, this
            .R6e = (t, i) => {
                return new AdvanceNoticeTabItem_1.AdvanceNoticeTabItem
            }, this.pqe = t => {
                var i = this.TabComponent.GetTabItemByIndex(t),
                    e = this.ViewModel.TabList[t],
                    e = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabInfoById(e),
                    e = AdvanceNoticeDefine_1.advanceNoticeTabTypeToTabViewName[e.Type];
                this.ViewModel.UpdateTabDataOnTabChange(t), this.TabViewComponent.ToggleCallBack(this.ViewModel,
                        e, i), this.AdvanceNoticeSwitchComponent.Refresh(this.ViewModel), this.ViewModel
                    ?.ClickTabLogEvent()
            }, this.yqe = t => {
                var t = this.ViewModel.TabList[t],
                    t = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingTabInfoById(t),
                    i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "AdvanceNoticeTitleIcon"),
                    t = new CommonTabData_1.CommonTabData(t.TabIcon, new CommonTabTitleData_1
                        .CommonTabTitleData("Advertising_SubTitle"), new CommonTabTitleData_1
                        .CommonTabTitleData(t.TabTitle));
                return t.SetSmallIcon(i), t
            }, this.oPm = t => {
                var i = this.TabViewComponent.GetTabViewByTabKey(this.ViewModel.CurrentTabView);
                i && i.OnSwitchSubTab(t)
            }, this.TIc = () => {
                this.CloseMe()
            }, this.JA1 = () => {
                this.AdvanceNoticeSwitchComponent.SelectPreviousThumb()
            }, this.ZA1 = () => {
                this.AdvanceNoticeSwitchComponent.SelectNextThumb()
            }, this.Xqm = () => {
                this.HasTabScrollFirstLateUpdate && this.gsi()
            }, this.Yqm = () => {
                this.HasTabScrollFirstLateUpdate || (this.gsi(), this.HasTabScrollFirstLateUpdate = !0)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIScrollViewWithScrollbarComponent],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.JA1],
            [7, this.ZA1]
        ]
    }
    async OnBeforeStartAsync() {
        this.ViewModel = this.OpenParam, this.ViewModel.OnSwitchSubTabDelegate = this.oPm, this
            .InitTabComponent(), this.AdvanceNoticeSwitchComponent = new AdvanceNoticeSwitchComponent_1
            .AdvanceNoticeSwitchComponent, this.AdvanceNoticeSwitchComponent.Initialize(this.GetButton(6), this
                .GetButton(7), this.GetScrollViewWithScrollbar(4), this.GetItem(5)), await this.Cpm();
        var t = this.TabComponent.GetScrollView(),
            t = (t.OnScrollValueChange.Bind(this.Xqm), t.OnLateUpdate.Bind(this.Yqm), this.ViewModel
                ?.ActivityId),
            t = ConfigManager_1.ConfigManager.AdvanceNoticeConfig.GetAdvertisingPageInfoByActivityId(t);
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), "Advertising_VersionText", t?.TitleVersion)
    }
    OnBeforeShow() {
        this.zqm(), this.HasTabScrollFirstLateUpdate = !1;
        let t = this.ViewModel.TabIndex;
        t && -1 !== t || (t = 0), this.TabComponent.LateScrollToToggleByIndex(t)
    }
    InitTabComponent() {
        var t = new CommonTabComponentData_1.CommonTabComponentData(this.R6e, this.pqe, this.yqe);
        this.TabComponent = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), t,
                this.TIc), this.TabComponent.SetHelpButtonShowState(!1), this.TabViewComponent =
            new TabViewComponent_1.TabViewComponent(this.GetItem(1))
    }
    async Cpm() {
        var t = this.ViewModel.TabList.length,
            t = this.TabComponent.CreateTabItemDataByLength(t);
        await this.TabComponent.RefreshTabItemAsync(t);
        let i = this.ViewModel.TabList.findIndex(t => t === this.ViewModel.DefaultSelectedTabId); - 1 === i && (
            i = 0), this.TabComponent.SelectToggleByIndex(i, !0)
    }
    gsi() {
        var t, i, e, o, s = this.ViewModel.TabList.length;
        this.TabComponent && !(s <= 0) && (t = this.TabComponent.GetScrollView(), e = this.TabComponent
            .GetTabItemByIndex(0)
            ?.GetRootItem(), s = this.TabComponent.GetTabItemByIndex(s - 1)
            ?.GetRootItem(), e) && s ? (i = (0, puerts_1.$ref)(3), o = (0, puerts_1.$ref)(3), t
            .GetOutOfBottomBoundsType(e, i, o, ActivityCommonDefine_1.REDDOT_TOLERANCE), e = (0, puerts_1
                .$ref)(3), o = (0, puerts_1.$ref)(3), t.GetOutOfBottomBoundsType(s, e, o,
                ActivityCommonDefine_1.REDDOT_TOLERANCE), this.GetItem(2)
            .SetUIActive(1 === (0, puerts_1.$unref)(i)), this.GetItem(3)
            .SetUIActive(2 === (0, puerts_1.$unref)(e))) : this.zqm()
    }
    zqm() {
        this.GetItem(2)
            .SetUIActive(!1), this.GetItem(3)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.TabComponent && (this.TabComponent.Destroy(), this.TabComponent = void 0)
    }
}
exports.AdvanceNoticeRootView = AdvanceNoticeRootView;
//# sourceMappingURL=AdvanceNoticeRootView.js.map
