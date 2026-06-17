"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryConfirmBoxAction = void 0;
const ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    HonamiStoryUtil_1 = require("../../../HonamiStory/HonamiStoryUtil"),
    InteractConfirmActionBase_1 = require("../InteractConfirmActionBase");
class HonamiStoryConfirmBoxAction extends InteractConfirmActionBase_1.InteractConfirmBoxActionBase {
    ConfigConfirmBoxData() {
        var o = this.Context.Option.ConfirmBox.Type;
        if (o) return (o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(o.Id))
            .SetTextArgs(this.GetLifeSupportCost()
                .toString()), o.FunctionMap.set(1, () => {
                this.ExecuteFinish(!1)
            }), o.FunctionMap.set(2, () => {
                this.ExecuteFinish(!0)
            }), o
    }
    GetHonamiStoryLifeSupport() {
        return ControllerHolder_1.ControllerHolder.FormationAttributeController.GetValue(13)
    }
    GetLifeSupportCost() {
        var o, r = this.Context?.Option?.Type;
        let e = 0;
        if (r)
            for (const t of r.Actions) "HonamiStoryReceiveCorruptedChestReward" === t.Name && ((o = t.Params)
                .CostGroup && 0 < o.CostGroup ? e += HonamiStoryUtil_1.HonamiStoryUtil
                .GetSteadyConsumeByCostGroup(o.CostGroup) : e += o.Cost);
        return e
    }
}
exports.HonamiStoryConfirmBoxAction = HonamiStoryConfirmBoxAction;
//# sourceMappingURL=HonamiStoryConfirmBoxAction.js.map
