"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.OpenSystemQuestMultiLineView = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemQuestMultiLineView extends OpenSystemBase_1.OpenSystemBase {
    async ExecuteOpenView(e, t) {
        var r = e.QuestBranchConfig?.EnableAnimation ?? !1;
        return 9 === t?.Type ? (await ControllerHolder_1.ControllerHolder.QuestMultiLineController
                .OpenQuestMultiLineView(e.BoardId, r, !0), !0) : void 0 !== await ControllerHolder_1
            .ControllerHolder.QuestMultiLineController.OpenQuestMultiLineView(e.BoardId, r)
    }
    GetViewName(e, t) {
        return "QuestMultiLineView"
    }
}
exports.OpenSystemQuestMultiLineView = OpenSystemQuestMultiLineView;
//# sourceMappingURL=OpenSystemQuestMultiLineView.js.map
