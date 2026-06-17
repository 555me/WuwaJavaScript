"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsHandbookView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData"),
    CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData"),
    CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData"),
    TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem"),
    CommonTabItem_1 = require("../../../Common/TabComponent/TabItem/CommonTabItem"),
    TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    SurvivorsActivityController_1 = require("../../Activity/SurvivorsActivityController"),
    tabIndexMap = {
        [0]: "SurvivorsItemTabView",
        2: "SurvivorsRoleTabView",
        1: "SurvivorsWeaponTabView"
    };
class SurvivorsHandbookView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dmo = void 0, this.lqe = void 0, this.yvt = [], this.Tvt = void 0, this.rGd =
            void 0, this.UOt = !0, this.fqe = (e, o) => {
                return new CommonTabItem_1.CommonTabItem
            }, this.pqe = e => {
                var o = this.yvt[e],
                    t = o.ChildViewName,
                    e = this.lqe.GetTabItemByIndex(e);
                this.Tvt?.ToggleCallBack(o, t, e, this.rGd), this.rGd && (this.rGd = void 0)
            }, this.yqe = e => {
                e = this.yvt[e];
                return new CommonTabData_1.CommonTabData(e.Icon, new CommonTabTitleData_1.CommonTabTitleData(e
                    .TabName))
            }, this.Awe = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ], this.BtnBindInfo = []
    }
    async OnBeforeStartAsync() {
        this.dmo = UiSceneManager_1.UiSceneManager.InitRoleSystemRoleActor(1);
        (this.dmo.Model?.CheckGetComponent(3))
        ?.SetLoadingOpen(!1);
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.fqe, this.pqe, this.yqe);
        this.lqe = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(1), e, this.Awe),
            this.lqe.SetHelpButtonShowState(!1), await this.oGd(), this.Gvt()
    }
    OnBeforeShow() {
        if (this.UOt) {
            this.T6d();
            var o = this.OpenParam;
            let e = 0;
            if (o) {
                const t = tabIndexMap[o.SelectTabType];
                void 0 !== t && -1 === (e = this.yvt.findIndex(e => e.ChildViewName === t)) && (e = 0), this
                    .rGd = o.SelectCfgId
            }
            this.lqe?.SelectToggleByIndex(e, !0), this.UOt = !1
        }
        SurvivorsActivityController_1.SurvivorsActivityController.CheckIsActivityClose()
    }
    T6d() {
        (this.dmo.Model?.CheckGetComponent(1))
        ?.SetTransformByTag("RoleCase"), ControllerHolder_1.ControllerHolder.RoleController.PlayRoleMontage(3, !
            1)
    }
    async oGd() {
        this.yvt = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList("SurvivorsHandbookView"),
            await this.lqe.RefreshTabItemByLengthAsync(this.yvt.length)
    }
    Gvt() {
        this.Tvt = new TabViewComponent_1.TabViewComponent(this.GetItem(0))
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.SurvivorsRogueModel.SaveCacheHandbookClickedMap(), this.dmo && (
                UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.dmo), this.dmo = void 0), this
            .lqe && (this.lqe.Destroy(), this.lqe = void 0)
    }
    OnAfterDestroy() {
        this.dmo && (UiSceneManager_1.UiSceneManager.DestroyRoleSystemRoleActor(this.dmo), this.dmo = void 0)
    }
}
exports.SurvivorsHandbookView = SurvivorsHandbookView;
//# sourceMappingURL=SurvivorsHandbookView.js.map
