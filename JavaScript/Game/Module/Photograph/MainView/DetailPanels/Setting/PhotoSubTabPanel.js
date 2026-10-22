"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSubTabPanel = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
PhotoSettingTabItem_1 = require("./PhotoSettingTabItem");
class PhotoSubTabPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.OnSubTabClick = e =>
        {};
        this.B7t = void 0;
        this.Hwn = () =>
        {
            var e = new PhotoSettingTabItem_1.PhotoSettingTabItem;
            return e.OnSubTabClick = this.tCM, e
        };
        this.tCM = e =>
        {
            this.OnSubTabClick(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UISprite], [2, UE.UIVerticalLayout], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.B7t = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(2); this.Hwn; this.GetItem(3).GetOwner());
        this.iCM()
    }
    iCM()
    {
        var e = Info_1.Info.IsMobilePlatform();
        this.GetSprite(0)?.SetUIActive(e);
        this.GetSprite(1)?.SetUIActive(!e)
    }
    async RefreshByDataAsync(e; t = !1)
    {
        await this.B7t.RefreshByDataAsync(e, t)
    }
    SelectByKey(e; t = !1)
    {
        this.B7t?.SelectGridProxyByKey(e, t)
    }
}
exports.PhotoSubTabPanel = PhotoSubTabPanel;
//# sourceMappingURL=PhotoSubTabPanel.js.map
