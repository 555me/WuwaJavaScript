"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MechanismTimelineController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager");
class MechanismTimelineController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            var e = super.OnInit();
            return GlobalData_1.GlobalData.IsPlayInEditor && UE.KuroMechanismTimelineSubsystem.GetSubSystem(
                    GlobalData_1.GlobalData.GameInstance)
                .BindMechanismEvent((0, puerts_1.toManualReleaseDelegate)(MechanismTimelineController.LNu)), e
        }
        static OnClear() {
            var e = super.OnClear();
            return GlobalData_1.GlobalData.IsPlayInEditor && (0, puerts_1.releaseManualReleaseDelegate)(
                MechanismTimelineController.LNu), e
        }
        static RequestSceneItemSequenceFrameStart(e, o, r, t) {
            e = Protocol_1.Aki.Protocol.UXc.create({
                ORs: e,
                F4n: o,
                kXc: r,
                OXc: t
            });
            Net_1.Net.Call(25302, e, e => {
                e && e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SceneItem", 18, "MechanismTimelineController.RequestSceneItemSequenceFrameStart", [
                        "ErrorCode", e.Cvs
                    ])
            })
        }
        static RequestSceneItemSequenceFrameEnd(e, o, r, t) {
            e = Protocol_1.Aki.Protocol.DXc.create({
                ORs: e,
                F4n: o,
                kXc: r,
                OXc: t
            });
            Net_1.Net.Call(19564, e, e => {
                e && e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error(
                    "SceneItem", 18, "MechanismTimelineController.RequestSceneItemSequenceFrameEnd", [
                        "ErrorCode", e.Cvs
                    ])
            })
        }
    }(exports.MechanismTimelineController = MechanismTimelineController)
    .LNu = (e, o, r, t, n) => {
        var a, l = ModelManager_1.ModelManager.MechanismTimelineModel.GetContextByPlayer(t);
        l ? 1 === l.ContextType ? (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(l.PbDataId))
            ?.IsInit ? (a = a.Entity?.GetComponent(335)) ? a.ExecuteEvent(t, e.toString(), o.toString(), r, l) : Log_1
            .Log.CheckError() && Log_1.Log.Error("LevelPlay", 18,
                "MechanismTimelineController.OnTriggerMechanismEvent:找不到SceneItemEventListenerComponent组件", [
                    "eventName", o
                ], ["executeType", r], ["sectionId", n], ["pbDataId", l.PbDataId]) : Log_1.Log.CheckError() && Log_1.Log
            .Error("LevelPlay", 18, "MechanismTimelineController.OnTriggerMechanismEvent:实体还未初始化", ["eventName", o], [
                "executeType", r
            ], ["sectionId", n], ["pbDataId", l.PbDataId]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 18,
                "MechanismTimelineController.OnTriggerMechanismEvent:暂未支持的上下文类型", ["eventName", o], ["executeType", r],
                ["sectionId", n]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 18,
                "MechanismTimelineController.OnTriggerMechanismEvent:找不到上下文", ["eventName", o], ["executeType", r], [
                    "sectionId", n
                ])
    };
//# sourceMappingURL=MechanismTimelineController.js.map
