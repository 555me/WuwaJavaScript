"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoTabMainView = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem");
CommonTabItem_1 = require("../../../Common/TabComponent/TabItem/CommonTabItem");
TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent");
class KurotatoTabMainView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.pua = [];
        this.Ivt = void 0;
        this.TabViewComponent = void 0;
        this.fqe = (e, o) =>
        {

            return new CommonTabItem_1.CommonTabItem
        };
        this.pqe = e =>
        {

            var o = this.pua[e];
            e = this.Ivt.GetTabItemByIndex(e);
            this.TabViewComponent.ToggleCallBack(o, o.ViewName, e)
        };
        this.yqe = e =>
        {

            e = this.pua[e];
            return new CommonTabData_1.CommonTabData(e.IconResourceId, new CommonTabTitleData_1.CommonTabTitleData(""))
        };
        this.Awe = () =>
        {

            this.CloseMe()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        await Promise.all([this.EdC()])
    }
    async EdC()
    {

        this.pua = [
        {

            ViewName: "KurotatoRoleOverviewTabView",
            IconResourceId: "SP_IconComDrawcard"
},
        {

            ViewName: "KurotatoWeaponOverviewTabView",
            IconResourceId: "SP_IconComDrawcard"
}];
        var e = new CommonTabComponentData_1.CommonTabComponentData(this.fqe; this.pqe; this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), e; this.Awe);
        this.Ivt.SetHelpButtonCallBack(() =>
        {

            var e = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdRoleInfo();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        });
        this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(1)), await this.Ivt.RefreshTabItemByLengthAsync(this.pua.length)
    }
    OnBeforeShow()
    {

        this.Ivt?.SelectToggleByIndex(0, !0)
    }
}
exports.KurotatoTabMainView = KurotatoTabMainView;
//# sourceMappingURL=KurotatoTabMainView.js.map
