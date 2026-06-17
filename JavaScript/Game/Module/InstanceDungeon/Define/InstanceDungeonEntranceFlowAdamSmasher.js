"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InstanceDungeonEntranceFlowAdamSmasher = void 0;
const UiManager_1 = require("../../../Ui/UiManager");
InstanceDungeonEntranceFlowBase_1 = require("./InstanceDungeonEntranceFlowBase");
class InstanceDungeonEntranceFlowAdamSmasher extends InstanceDungeonEntranceFlowBase_1.InstanceDungeonEntranceFlowBase
{

    OnCreate()
    {

        this.AddStep(() =>
        {

            UiManager_1.UiManager.OpenView("AdamSmasherSelectView")
        })
    }
}
exports.InstanceDungeonEntranceFlowAdamSmasher = InstanceDungeonEntranceFlowAdamSmasher;
//# sourceMappingURL=InstanceDungeonEntranceFlowAdamSmasher.js.map
