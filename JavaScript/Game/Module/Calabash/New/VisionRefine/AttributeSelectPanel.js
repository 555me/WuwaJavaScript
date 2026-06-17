"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AttributeSelectPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../Util/LguiUtil");
AttributeSelectGrid_1 = require("./AttributeSelectGrid");
class AttributeSelectPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.eGe = void 0;
        this.CallBackClick = void 0;
        this.G1o = () =>
        {

            var t = new AttributeSelectGrid_1.AttributeSelectGrid;
            return t.OnClickToggleCallBack = this.y1c, t
        };
        this.y1c = (t, e) =>
        {

            this.CallBackClick && this.CallBackClick(t);
            this.eGe.DeselectCurrentGridProxy();
            this.eGe.SelectGridProxy(e)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIGridLayout], [1, UE.UIItem], [2, UE.UIText]]
    }
    OnStart()
    {

        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "VisionRefineAttributeSelect");
        this.eGe = new GenericLayout_1.GenericLayout(this.GetGridLayout(0); this.G1o; this.GetItem(1).GetOwner())
    }
    RefreshByData(t; e = void 0)
    {

        this.nRg(t, e)
    }
    async nRg(t; e = void 0)
    {

        await this.eGe.RefreshByDataAsync(t), void 0 !== e && this.eGe.SelectGridProxy(e)
    }
}
exports.AttributeSelectPanel = AttributeSelectPanel;
//# sourceMappingURL=AttributeSelectPanel.js.map
