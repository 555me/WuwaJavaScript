"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmallItemGridRightTopValueComponent = void 0;
const UE = require("ue");
SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridRightTopValueComponent extends SmallItemGridComponent_1.SmallItemGridComponent
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    GetResourceId()
    {
        return "UiItem_EnemyCount"
    }
    OnRefresh(e)
    {
        var t = !!e;
        this.SetActive(t), t && this.GetText(0)?.SetText(e)
    }
    GetLayoutLevel()
    {
        return 1
    }
}
exports.SmallItemGridRightTopValueComponent = SmallItemGridRightTopValueComponent;
//# sourceMappingURL=SmallItemGridRightTopValueComponent.js.map
