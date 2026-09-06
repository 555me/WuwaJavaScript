"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotFunctionPhotograph = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
RedDotBase_1 = require("../../RedDotBase");
class RedDotFunctionPhotograph extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.RedDotFilter, EventDefine_1.EEventName.LocalStorageInitPlayerId]
    }
    OnCheck()
    {
        return !1
    }
}
exports.RedDotFunctionPhotograph = RedDotFunctionPhotograph;
//# sourceMappingURL=RedDotFunctionPhotograph.js.map
