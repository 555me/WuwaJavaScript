"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlOutBackpackFocusMap = void 0;
const UiNavigationNewController_1 = require("../../../../../UiNavigation/New/UiNavigationNewController");
class DangoBrawlOutBackpackFocusMap
{
    constructor()
    {
        this.v3o = new Map
    }
    Bind(o)
    {
        var a = o.GetRootItem();
        void 0 !== a && this.v3o.set(a, o)
    }
    Clear()
    {
        this.v3o.clear()
    }
    TryFindFocusItem()
    {
        var o = UiNavigationNewController_1.UiNavigationNewController.GetCurrentNavigationFocusListener()?.RootUIComp;
        if (void 0 !== o) return this.v3o.get(o)
    }
}
exports.DangoBrawlOutBackpackFocusMap = DangoBrawlOutBackpackFocusMap;
//# sourceMappingURL=DangoBrawlOutBackpackFocusMap.js.map
