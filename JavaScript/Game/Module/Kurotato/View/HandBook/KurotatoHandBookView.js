"use strict";
Object.defineProperty(exports, "__esModule", { value: !0 }), exports.KurotatoHandBookView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem"),
    TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent"),
    KurotatoDefine_1 = require("../../KurotatoDefine"),
    KurotatoTabItem_1 = require("../Overview/KurotatoTabItem");
class KurotatoHandBookView extends UiViewBase_1.UiViewBase { constructor() { super(...arguments), this.yvt = [], this
                .Ivt = void 0, this.Tvt = void 0, this.i71 = () => { this.CloseMe() }, this.QCu =
            () => { ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(KurotatoDefine_1
                        .KUROTATO_HAND_BOOK_HELPID) }, this.fqe = o => new KurotatoTabItem_1.KurotatoTabItem, this
                .pqe = o => { var t = this.yvt[o],
                        e = t.ChildViewName,
                        o = this.Ivt.GetTabItemByIndex(o),
                        i = { OnCloseView: this.i71, LevelSelectViewData: this.OpenParam };
                    this.Tvt.ToggleCallBack(t, e, o, i) }, this.yqe = o => { o = this.yvt[
                    o]; return new CommonTabData_1.CommonTabData(o.Icon, new CommonTabTitleData_1
                            .CommonTabTitleData(o.TabName)) } } OnRegisterComponent() { this
                .ComponentRegisterInfos = [
                    [0, UE.UIItem],
                    [1, UE.UIItem]
                ] } async OnBeforeStartAsync() { var o = new CommonTabComponentData_1.CommonTabComponentData(this
                    .fqe, this.pqe, this.yqe),
                o = (this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(1)), this.Ivt =
                    new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), o, this.i71),
                    this.Ivt.SetHelpButtonShowState(!0), this.Ivt.SetHelpButtonCallBack(this.QCu), this.yvt =
                    ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList(this.Info.Name), this.yvt
                    .length),
                o = this.Ivt.CreateTabItemDataByLength(o);
            await this.Ivt.RefreshTabItemAsync(o) } OnBeforeShow() { this.OpenParam?.RoleId ? this.Ivt
                .SelectToggleByIndex(1) : this.Ivt.SelectToggleByIndex(0), this.K8e() } OnBeforeHide() { this
                .jN0(), this.Ovt() } K8e() { this.p1c("KurotatoHandBookRoleTabView", "RedDotKurotatoRole", !0),
                this.p1c("KurotatoHandBookWeaponTabView", "RedDotKurotatoWeaponAndProp", !0) } Ovt() { this.p1c(
                "KurotatoHandBookRoleTabView", "RedDotKurotatoRole", !1), this.p1c(
                "KurotatoHandBookWeaponTabView", "RedDotKurotatoWeaponAndProp", !1) } jN0() { var o, t = this
                .Ivt.GetSelectedIndex();
            t < 0 || (t = this.yvt[t]?.ChildViewName, o = ActivityControllerHolder_1.ActivityControllerHolder
                .KurotatoActivityController.GetActivityData(), "KurotatoHandBookRoleTabView" === t ? o
                .ReadRoleRedDot() : "KurotatoHandBookWeaponTabView" === t && (o.ReadKurotatoItemRedDot(), o
                    .ReadKurotatoWeaponRedDot())) } p1c(t, o, e) { var i = this.yvt.findIndex(o => o
                .ChildViewName === t);
            0 <= i && (i = this.Ivt.GetTabItemByIndex(i), e ? i?.BindRedDot(o) : i?.UnBindRedDot()) } } exports
    .KurotatoHandBookView = KurotatoHandBookView;
//# sourceMappingURL=KurotatoHandBookView.js.map
