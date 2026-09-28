"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GiantDeliverBtnItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class GiantDeliverBtnItem extends UiPanelBase_1.UiPanelBase
{
    async Init(e)
    {
        await this.CreateThenShowByActorAsync(e.GetOwner())
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UIItem]]
    }
    GetRedDotItem()
    {
        return this.GetItem(2)
    }
}
exports.GiantDeliverBtnItem = GiantDeliverBtnItem;
//# sourceMappingURL=GiantDeliverBtnItem.js.map
