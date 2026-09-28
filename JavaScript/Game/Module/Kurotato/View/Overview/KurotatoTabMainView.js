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
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
CommonTabComponentData_1 = require("../../../Common/TabComponent/CommonTabComponentData");
CommonTabData_1 = require("../../../Common/TabComponent/CommonTabData");
CommonTabTitleData_1 = require("../../../Common/TabComponent/CommonTabTitleData");
TabComponentWithCaptionItem_1 = require("../../../Common/TabComponent/TabComponentWithCaptionItem");
TabViewComponent_1 = require("../../../Common/TabComponent/TabViewComponent");
KurotatoTabItem_1 = require("./KurotatoTabItem");
class KurotatoTabMainView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.pua = [];
        this.Ivt = void 0;
        this.TabViewComponent = void 0;
        this.sZp = void 0;
        this.aZp = 0;
        this.Cua = 0;
        this.Evy = void 0;
        this.fqe = (t, e) =>
        {
            return new KurotatoTabItem_1.KurotatoTabItem
        };
        this.pqe = t =>
        {
            this.Cua = t;
            var e = this.pua[t];
            t = this.Ivt.GetTabItemByIndex(t);
            o = this.hZp();
            this.TabViewComponent.ToggleCallBack(e, e.ViewName, t, o)
        };
        this.yqe = t =>
        {
            var t = this.pua[t];
            e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t.IconResourceId);
            return new CommonTabData_1.CommonTabData(e, new CommonTabTitleData_1.CommonTabTitleData(t.TitleId))
        };
        this.Awe = () =>
        {
            this.CloseMe()
        };
        this.lZp = () =>
        {
            this.sZp && (this.aZp = 0 === this.aZp ? 1 : 0; this.Ivy(); this.pqe(this.Cua))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.sZp = this.OpenParam;
        this.sZp && (this.aZp = this.sZp.DefaultIndex), await Promise.all([this.EdC();
this.Tvy()])
    }
    async EdC()
    {
        this.pua = [
        {
            ViewName: "KurotatoRoleOverviewTabView",
            IconResourceId: "SP_IconKurotatoTab1",
            TitleId: "PrefabTextItem_47335725_Text"
        },
        {
            ViewName: "KurotatoWeaponOverviewTabView",
            IconResourceId: "SP_IconKurotatoTab2",
            TitleId: "KurotatoHandBookWeaponTabView_Name"
        }];
        var t = new CommonTabComponentData_1.CommonTabComponentData(this.fqe; this.pqe; this.yqe);
        this.Ivt = new TabComponentWithCaptionItem_1.TabComponentWithCaptionItem(this.GetItem(0), t; this.Awe);
        this.Ivt.SetHelpButtonCallBack(() =>
        {
            var t = ConfigManager_1.ConfigManager.KurotatoConfig.GetHelpIdRoleInfo();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t)
        });
        this.TabViewComponent = new TabViewComponent_1.TabViewComponent(this.GetItem(1)), await this.Ivt.RefreshTabItemByLengthAsync(this.pua.length)
    }
    async Tvy()
    {
        this.Evy = new ButtonItem_1.ButtonItem;
        this.Evy.SetFunction(this.lZp), await this.Evy.CreateThenShowByActorAsync(this.GetItem(2).GetOwner())
    }
    OnBeforeShow()
    {
        var t = void 0 !== this.sZp && 1 < this.sZp.InstInfos.length;
        this.Evy?.SetActive(t), t && this.Ivy();
        this.Ivt?.SelectToggleByIndex(0, !0)
    }
    Ivy()
    {
        this.Evy?.SetLocalTextNew(0 === this.aZp ? "Kurotato_Save_Old" : "Kurotato_Save_New")
    }
    hZp()
    {
        if (this.sZp) return this.sZp.InstInfos[this.aZp]
    }
    GetGuideUiItemAndUiItemForShowEx(t)
    {
        return "DetailTab" === t[0] && !((t = Number(t[1]) - 1) < 0 || Number.isNaN(t)) && (t = (this.Ivt?.GetTabItemByIndex(t))?.GetRootItem()) ? [t, t] : void 0
    }
}
exports.KurotatoTabMainView = KurotatoTabMainView;
//# sourceMappingURL=KurotatoTabMainView.js.map
