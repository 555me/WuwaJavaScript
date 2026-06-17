"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WriteLetterController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    WriteLetterById_1 = require("../../../Core/Define/ConfigQuery/WriteLetterById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TsInteractionUtils_1 = require("../../Module/Interaction/TsInteractionUtils"),
    UiManager_1 = require("../../Ui/UiManager");
class WriteLetterController extends ControllerBase_1.ControllerBase {
    static OpenWriteLetter(e) {
        var t, r, o, i = WriteLetterById_1.configWriteLetterById.GetConfig(e.Id);
        i ? (r = i.GetFlowAt(0), o = i.GetFlowAt(1), t = i.GetFlowAt(2), r && o && t ? (r = this.Mv0(r, o, t)) ?
            (o = {
                    FlowListName: r.FlowListName,
                    FlowId: r.FlowId,
                    StateId: r.StateId,
                    LetterStyle: this.Ev0(i.Style),
                    GameplayId: e.Id.toString()
                }, TsInteractionUtils_1.TsInteractionUtils.RegisterOpenViewName("WriteLetterView"),
                UiManager_1.UiManager.OpenView("WriteLetterView", o)) : Log_1.Log.CheckError() && Log_1.Log
            .Error("Event", 7, "[WriteLetterController] 写信Flow解析失败", ["WriteLetterId", e.Id]) : Log_1.Log
            .CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信配置Flow为空", [
                "WriteLetterId", e.Id
            ])) : Log_1.Log.CheckError() && Log_1.Log.Error("Event", 7, "[WriteLetterController] 写信配置不存在", [
            "WriteLetterId", e.Id
        ])
    }
    static RequestWriteLetterComplete(e) {
        var t = Protocol_1.Aki.Protocol.wJn.create();
        t.a5n = e, t.h5n = Protocol_1.Aki.Protocol.h3s.Proto_WriteLetter, Net_1.Net.Call(29133, t, e => {})
    }
    static Ev0(e) {
        e = e.trim()
            .toUpperCase();
        return "Rover" !== e && "Yangyang" === e ? 1 : 0
    }
    static Mv0(e, t, r) {
        e = e.trim(), t = Number(t), r = Number(r);
        if (e && !Number.isNaN(t) && !Number.isNaN(r)) return {
            FlowListName: e,
            FlowId: t,
            StateId: r,
            LetterStyle: 0
        }
    }
}
exports.WriteLetterController = WriteLetterController;
//# sourceMappingURL=WriteLetterController.js.map
