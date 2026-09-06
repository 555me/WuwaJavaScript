"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmallItemGridEchoStackComponent = void 0;
const UE = require("ue");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
SmallItemGridComponent_1 = require("./SmallItemGridComponent");
class SmallItemGridEchoStackComponent extends SmallItemGridComponent_1.SmallItemGridComponent
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    GetResourceId()
    {
        return "PnlEchoStackB"
    }
    GetLayoutLevel()
    {
        return 1
    }
    OnRefresh(t)
    {
        var e;
        t && (t.Count <= 0 ? this.SetActive(!1) : (e = PhantomStackUtil_1.PhantomStackUtil.GetEchoStackBadgeSpritePath(t.Type); this.SetSpriteByPath(e; this.GetSprite(0), !1); this.GetText(1)?.SetText(PhantomStackUtil_1.PhantomStackUtil.GetEchoStackBadgeCountText(t.Count)); this.SetActive(!0)))
    }
}
exports.SmallItemGridEchoStackComponent = SmallItemGridEchoStackComponent;
//# sourceMappingURL=SmallItemGridEchoStackComponent.js.map
