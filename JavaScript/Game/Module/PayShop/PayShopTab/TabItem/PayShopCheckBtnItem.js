"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PayShopCheckBtnItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
class PayShopCheckBtnItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Callback = () =>
        {};
        this._nd = () =>
        {

            this.Callback?.()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent]];
        this.BtnBindInfo = [[0;
this._nd]]
    }
    SetCallback(e)
    {

        this.Callback = e
    }
}
exports.PayShopCheckBtnItem = PayShopCheckBtnItem;
//# sourceMappingURL=PayShopCheckBtnItem.js.map
