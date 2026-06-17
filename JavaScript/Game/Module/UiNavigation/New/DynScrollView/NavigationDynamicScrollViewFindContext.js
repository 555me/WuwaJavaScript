"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.NavigationDynamicScrollViewFindContext = void 0;
const Vector_1 = require("../../../../../Core/Utils/Math/Vector");
class NavigationDynamicScrollViewFindContext
{

    constructor()
    {

        this.LastListenerPosition = Vector_1.Vector.Create();
        this.WrapMode = 0;
        this.PriorityMode = 1;
        this.IsVertical = !1;
        this.NavigateTolerance = 0;
        this.NavigateToleranceReverse = 0;
        this.ScrollView = void 0;
        this.GroupConfig = void 0;
        this.NegativeDirection = !1;
        this.Reversed = !1;
        this.LastListener = void 0;
        this.NextType = 0;
        this.NeedWaitScroll = !1;
        this.IsScrollToEdge = !1;
        this.VerticalScrollValue = 0;
        this.HorizontalScrollValue = 0
    }
}
exports.NavigationDynamicScrollViewFindContext = NavigationDynamicScrollViewFindContext;
//# sourceMappingURL=NavigationDynamicScrollViewFindContext.js.map
