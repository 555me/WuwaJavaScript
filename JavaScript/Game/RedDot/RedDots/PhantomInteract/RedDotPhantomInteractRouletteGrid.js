"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotPhantomInteractRouletteGrid = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhantomInteractRouletteGrid extends RedDotBase_1.RedDotBase
{

    OnCheck(e)
    {

        return ModelManager_1.ModelManager.PhantomInteractModel.CheckAnyPhantomInteractUnlockRedDot()
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.PhantomInteractNewUnlock]
    }
    IsAllEventParamAsUId()
    {

        return !1
    }
}
exports.RedDotPhantomInteractRouletteGrid = RedDotPhantomInteractRouletteGrid;
//# sourceMappingURL=RedDotPhantomInteractRouletteGrid.js.map
