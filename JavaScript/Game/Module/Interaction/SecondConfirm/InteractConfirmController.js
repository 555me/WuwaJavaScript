"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.InteractConfirmController = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    IAction_1 = require("../../../../UniverseEditor/Interface/IAction"),
    LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    CommonConfirmBoxAction_1 = require("./Action/CommonConfirmBoxAction"),
    HonamiStoryConfirmBoxAction_1 = require("./Action/HonamiStoryConfirmBoxAction"),
    HonamiStoryLeaveTipAction_1 = require("./Action/HonamiStoryLeaveTipAction");
class InteractConfirmController {
    static RegisterActions() {
        this.Som(IAction_1.EInteractionConfirmBoxType.Common, CommonConfirmBoxAction_1.CommonConfirmBoxAction), this
            .Som(IAction_1.EInteractionConfirmBoxType.HonamiStoryCorruptedChest, HonamiStoryConfirmBoxAction_1
                .HonamiStoryConfirmBoxAction), this.Som(IAction_1.EInteractionConfirmBoxType
                .HonamiStoryEvacuateConfirm, HonamiStoryLeaveTipAction_1.HonamiStoryLeaveTipAction)
    }
    static HandleAction(t, e) {
        if (!t || !t.ConfirmBox) return 0;
        var o = this.GetAction(t.ConfirmBox.Type.Type);
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("Interaction", 93, "[交互二次确认] 未注册的二次确认类型", [
            "二次确认类型", t.ConfirmBox.Type
        ]), 0;
        this.Mom && this.Mom[1].Cancel();
        var n = this.hJ++,
            t = LevelGeneralContextDefine_1.InteractSecondConfirmContext.Create(n, t),
            t = (t.ConfirmCallback = (t, o, n) => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 93, "[交互二次确认] 交互二次确认结束", ["Handle", t],
                    ["结果", o]), InteractConfirmController.CheckHandleValid(t) && (e(t, o, n), this.Mom =
                    void 0)
            }, o.Execute(t));
        return t ? (this.Mom = [n, o], n) : 0
    }
    static CancelAction(t) {
        this.Mom?.[0] === t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Interaction", 93, "取消交互二次确认", ["Handle",
            t
        ]), this.Mom[1].Cancel(), this.Mom = void 0)
    }
    static GetAction(t) {
        t = this.dYu.get(t);
        if (t) return t
    }
    static ReleaseAction(t) {
        this.dYu.get(t) && this.dYu.delete(t)
    }
    static CheckHandleValid(t) {
        return this.Mom?.[0] === t
    }
    static Clear() {
        InteractConfirmController.Mom && InteractConfirmController.Mom[1].Cancel(), InteractConfirmController.Mom =
            void 0, InteractConfirmController.dYu.clear()
    }
}(exports.InteractConfirmController = InteractConfirmController)
.dYu = new Map, InteractConfirmController.hJ = 1, InteractConfirmController.Mom = void 0, InteractConfirmController
    .Som = (t, o) => {
        InteractConfirmController.dYu.has(t) || (o = new o, InteractConfirmController.dYu.set(t, o))
    };
//# sourceMappingURL=InteractConfirmController.js.map
