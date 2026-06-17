"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotPhantomInteractUnlock = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
PhantomInteractModel_1 = require("../../../Module/Phantom/PhantomInteract/PhantomInteractModel");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhantomInteractUnlock extends RedDotBase_1.RedDotBase
{

    OnCheck(e)
    {

        return PhantomInteractModel_1.PhantomInteractModel.CheckPhantomInteractUnlockRedDot(e)
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.PhantomInteractNewUnlock]
    }
}
exports.RedDotPhantomInteractUnlock = RedDotPhantomInteractUnlock;
//# sourceMappingURL=RedDotPhantomInteractUnlock.js.map
