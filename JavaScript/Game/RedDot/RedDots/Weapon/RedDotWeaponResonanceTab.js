"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotWeaponResonanceTab = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotWeaponResonanceTab extends RedDotBase_1.RedDotBase
{

    IsMultiple()
    {

        return !0
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.RedDotRefreshItemData, EventDefine_1.EEventName.WeaponResonanceSuccess]
    }
    OnCheck(e)
    {

        return ModelManager_1.ModelManager.WeaponModel.RedDotWeaponResonanceCondition(e)
    }
}
exports.RedDotWeaponResonanceTab = RedDotWeaponResonanceTab;
//# sourceMappingURL=RedDotWeaponResonanceTab.js.map
