"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotBossPilingReward = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotBossPilingReward extends RedDotBase_1.RedDotBase
{

    OnGetEvents()
    {

        return [EventDefine_1.EEventName.OnBossPilingReward]
    }
    OnCheck()
    {

        var e = ModelManager_1.ModelManager.BossPilingModel.GetActivityData();
        return !!e && e.CheckTaskRedDot()
    }
}
exports.RedDotBossPilingReward = RedDotBossPilingReward;
//# sourceMappingURL=RedDotBossPilingReward.js.map
