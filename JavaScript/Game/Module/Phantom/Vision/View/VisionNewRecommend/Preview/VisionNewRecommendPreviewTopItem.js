"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionNewRecommendPreviewTopItem = void 0;
const UE = require("ue");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
VisionAssembleSuitItem_1 = require("../../VisionAssemble/VisionAssembleSuitItem");
class VisionNewRecommendPreviewTopItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.eGe = void 0;
        this.sGe = () =>
        {
            return new VisionAssembleSuitItem_1.VisionAssembleSuitItem
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIHorizontalLayout], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.eGe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1); this.sGe)
    }
    Refresh(e)
    {
        var i = ModelManager_1.ModelManager.PhantomBattleModel.GetMaxCost();
        this.GetText(0).SetText(e.Cost + "/" + i);
        this.eGe?.RefreshByData(e.SuitList)
    }
}
exports.VisionNewRecommendPreviewTopItem = VisionNewRecommendPreviewTopItem;
//# sourceMappingURL=VisionNewRecommendPreviewTopItem.js.map
