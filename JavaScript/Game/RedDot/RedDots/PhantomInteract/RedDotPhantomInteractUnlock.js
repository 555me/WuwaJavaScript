"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotPhantomInteractUnlock = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhantomInteractUnlock extends RedDotBase_1.RedDotBase
{
    OnCheck(e)
    {
        return ModelManager_1.ModelManager.PhantomInteractModel.CheckPhantomInteractUnlockRedDot(e)
    }
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.PhantomInteractNewUnlock]
    }
}
exports.RedDotPhantomInteractUnlock = RedDotPhantomInteractUnlock;
//# sourceMappingURL=RedDotPhantomInteractUnlock.js.map
