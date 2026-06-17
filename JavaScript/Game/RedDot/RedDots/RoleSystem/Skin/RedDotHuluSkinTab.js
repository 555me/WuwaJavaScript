"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotHuluSkinTab = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../../Manager/ModelManager");
RedDotBase_1 = require("../../../RedDotBase");
class RedDotHuluSkinTab extends RedDotBase_1.RedDotBase
{

    IsMultiple()
    {

        return !1
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.HuluSkinRedDotRefresh]
    }
    OnCheck()
    {

        return ModelManager_1.ModelManager.CalabashSkinModel.CheckCalabashSkinHasRedDot()
    }
}
exports.RedDotHuluSkinTab = RedDotHuluSkinTab;
//# sourceMappingURL=RedDotHuluSkinTab.js.map
