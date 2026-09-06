"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotGiantMindsetEntry = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
GiantConfig_1 = require("../../../Module/Giant/GiantConfig");
RedDotBase_1 = require("../../RedDotBase");
class RedDotGiantMindsetEntry extends RedDotBase_1.RedDotBase
{
    IsMultiple()
    {
        return !0
    }
    IsAllEventParamAsUId()
    {
        return !1
    }
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.OnGiantStableValueChange, EventDefine_1.EEventName.OnGiantEcoStatusChange, EventDefine_1.EEventName.OnGiantAccessProgressChange, EventDefine_1.EEventName.OnGetNewItem, EventDefine_1.EEventName.OnRemoveItemRedDot]
    }
    OnCheck(e)
    {
        return !GiantConfig_1.GiantConfig.HasNewAccessForEco(e) && GiantConfig_1.GiantConfig.CanEcoLevelUp(e)
    }
}
exports.RedDotGiantMindsetEntry = RedDotGiantMindsetEntry;
//# sourceMappingURL=RedDotGiantMindsetEntry.js.map
