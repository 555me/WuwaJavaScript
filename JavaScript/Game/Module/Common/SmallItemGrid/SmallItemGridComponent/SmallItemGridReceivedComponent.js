"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmallItemGridReceivedComponent = void 0;
const UE = require("ue");
SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridReceivedComponent extends SmallItemGridComponent_1.SmallItemGridComponent
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    OnRefresh(e)
    {
        this.SetActive(e)
    }
    SetSpriteColor(e)
    {
        this.GetSprite(0).SetColor(UE.Color.FromHex(e))
    }
    GetResourceId()
    {
        return "UiItem_ItemBReceived"
    }
    GetLayoutLevel()
    {
        return 0
    }
}
exports.SmallItemGridReceivedComponent = SmallItemGridReceivedComponent;
//# sourceMappingURL=SmallItemGridReceivedComponent.js.map
