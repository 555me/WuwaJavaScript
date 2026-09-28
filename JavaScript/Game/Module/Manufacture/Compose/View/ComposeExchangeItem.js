"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ComposeExchangeItem = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
ComposeDefine_1 = require("../ComposeDefine");
class ComposeExchangeItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    OnRefresh(e, o, t)
    {
        var i = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(e.L8n);
        r = ModelManager_1.ModelManager.ComposeModel.CurrentExchangeConsume;
        r = 0 < r ? r : ComposeDefine_1.EXCHANGE_COUNT;
        let s = "";
        i = {
            Type: 4,
            Data: e,
            BottomText: s = i < r ? StringUtils_1.StringUtils.Format(ComposeDefine_1.EXCHANGE_MATERIAL_NOT_ENOUGHT_TEXT_PATTERN, i.toString()) : StringUtils_1.StringUtils.Format(ComposeDefine_1.EXCHANGE_MATERIAL_ENOUGHT_TEXT_PATTERN, i.toString()),
            IsDisable: i < r
        };
        e.K6n && (i.ItemConfigId = e.L8n);
        this.Apply(i);
        this.SetIsPhantomLock(!e.K6n);
        this.SetSelected(!1)
    }
    OnSelected(e)
    {
        this.SetSelected(!0)
    }
    OnDeselected(e)
    {
        this.SetSelected(!1)
    }
}
exports.ComposeExchangeItem = ComposeExchangeItem;
//# sourceMappingURL=ComposeExchangeItem.js.map
