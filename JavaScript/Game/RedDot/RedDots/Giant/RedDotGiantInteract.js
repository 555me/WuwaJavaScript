"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotGiantInteract = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
GiantConfig_1 = require("../../../Module/Giant/GiantConfig");
RedDotBase_1 = require("../../RedDotBase");
class RedDotGiantInteract extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.OnGiantNodeInteractChange]
    }
    OnCheck()
    {
        return GiantConfig_1.GiantConfig.HasUnreadActivatedNode()
    }
}
exports.RedDotGiantInteract = RedDotGiantInteract;
//# sourceMappingURL=RedDotGiantInteract.js.map
