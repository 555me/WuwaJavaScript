"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoAttributeComponent = void 0;
const ActivityAttributeComponent_1 = require("../../../../../ActivityGamePlay/ActivityGameplayEntity/Component/ActivityAttributeComponent");
DangoBrawlDataComponent_1 = require("./DangoBrawlDataComponent");
class DangoAttributeComponent extends ActivityAttributeComponent_1.ActivityAttributeComponent
{
    static get Dependencies()
    {
        return [DangoBrawlDataComponent_1.DangoBrawlDataComponent]
    }
}
exports.DangoAttributeComponent = DangoAttributeComponent;
//# sourceMappingURL=DangoAttributeComponent.js.map
