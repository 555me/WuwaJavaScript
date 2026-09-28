"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MediumItemGridEchoStackComponent = void 0;
const UE = require("ue");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
MediumItemGridComponent_1 = require("./MediumItemGridComponent");
class MediumItemGridEchoStackComponent extends MediumItemGridComponent_1.MediumItemGridComponent
{
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText]]
    }
    GetResourceId()
    {
        return "PnlEchoStack"
    }
    OnRefresh(t)
    {
        var e;
        t && (t.Count <= 0 ? this.SetActive(!1) : (e = PhantomStackUtil_1.PhantomStackUtil.GetEchoStackBadgeSpritePath(t.Type); this.SetSpriteByPath(e; this.GetSprite(0), !1); this.GetText(1)?.SetText(PhantomStackUtil_1.PhantomStackUtil.GetEchoStackBadgeCountText(t.Count)); this.SetActive(!0)))
    }
}
exports.MediumItemGridEchoStackComponent = MediumItemGridEchoStackComponent;
//# sourceMappingURL=MediumItemGridEchoStackComponent.js.map
