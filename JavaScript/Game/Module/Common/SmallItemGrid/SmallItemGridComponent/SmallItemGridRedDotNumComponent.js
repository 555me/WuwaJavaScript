"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmallItemGridRedDotNumComponent = void 0;
const UE = require("ue");
SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridRedDotNumComponent extends SmallItemGridComponent_1.SmallItemGridComponent
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnRefresh(e)
    {
        void 0 === e || e <= 0 ? this.SetActive(!1) : (this.GetText(0).SetText(e.toString()); this.SetActive(!0))
    }
    GetResourceId()
    {
        return "UiItem_ItemRedDotNum"
    }
    GetLayoutLevel()
    {
        return 0
    }
}
exports.SmallItemGridRedDotNumComponent = SmallItemGridRedDotNumComponent;
//# sourceMappingURL=SmallItemGridRedDotNumComponent.js.map
