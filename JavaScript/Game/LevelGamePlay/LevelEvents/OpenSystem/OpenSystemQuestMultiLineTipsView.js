"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemQuestMultiLineTipsView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemQuestMultiLineTipsView extends OpenSystemBase_1.OpenSystemBase {
    GetViewName(e, t) {
        return "QuestMultiLineTipsView"
    }
    async ExecuteOpenView(e, t) {
        var s;
        return !!e.BoardId && (s = e.QuestBranchConfig?.EnableAnimation ?? !1, t = 9 === t?.Type,
            ControllerHolder_1.ControllerHolder.QuestMultiLineController.OpenQuestMultiLineTipsViewAsync(e
                .BoardId, t, s))
    }
}
exports.OpenSystemQuestMultiLineTipsView = OpenSystemQuestMultiLineTipsView;
//# sourceMappingURL=OpenSystemQuestMultiLineTipsView.js.map
