"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MechanismTimelineController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
Protocol_1 = require("../../../Core/Define/Net/Protocol");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Net_1 = require("../../../Core/Net/Net");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
class MechanismTimelineController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        var e = super.OnInit();
        return UE.KuroMechanismTimelineSubsystem.GetSubSystem(GlobalData_1.GlobalData.GameInstance).BindMechanismEvent((0, puerts_1.toManualReleaseDelegate)(MechanismTimelineController.LNu)), e
    }
    static OnClear()
    {
        var e = super.OnClear();
        return (0, puerts_1.releaseManualReleaseDelegate)(MechanismTimelineController.LNu), e
    }
    static RequestSceneItemSequenceFrameStart(e, r, o, t)
    {
        e = Protocol_1.Aki.Protocol.UXc.create(
        {
            ORs: e,
            F4n: r,
            kXc: o,
            OXc: t
        });
        Net_1.Net.Call(20858, e; e =>
        {
            e && e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 19, "MechanismTimelineController.RequestSceneItemSequenceFrameStart", ["ErrorCode", e.Cvs])
        })
    }
    static RequestSceneItemSequenceFrameEnd(e, r, o, t)
    {
        e = Protocol_1.Aki.Protocol.DXc.create(
        {
            ORs: e,
            F4n: r,
            kXc: o,
            OXc: t
        });
        Net_1.Net.Call(24870, e; e =>
        {
            e && e.Cvs !== Protocol_1.Aki.Protocol.Q4n.KRs && Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 19, "MechanismTimelineController.RequestSceneItemSequenceFrameEnd", ["ErrorCode", e.Cvs])
        })
    }
}(exports.MechanismTimelineController = MechanismTimelineController).LNu = (e, r, o, t, n) =>
{
    var a;
    i = ModelManager_1.ModelManager.MechanismTimelineModel.GetContextByPlayer(t);
    i ? 1 === i.ContextType ? (a = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(i.PbDataId))?.IsInit ? (a = a.Entity?.GetComponent(342)) ? a.ExecuteEvent(t, e.toString(), r.toString(), o, i) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 19, "MechanismTimelineController.OnTriggerMechanismEvent:找不到SceneItemEventListenerComponent组件", ["eventName", r], ["executeType", o], ["sectionId", n], ["pbDataId", i.PbDataId]) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 19, "MechanismTimelineController.OnTriggerMechanismEvent:实体还未初始化", ["eventName", r], ["executeType", o], ["sectionId", n], ["pbDataId", i.PbDataId]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 19, "MechanismTimelineController.OnTriggerMechanismEvent:暂未支持的上下文类型", ["eventName", r], ["executeType", o], ["sectionId", n]) : Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 19, "MechanismTimelineController.OnTriggerMechanismEvent:找不到上下文", ["eventName", r], ["executeType", o], ["sectionId", n])
};
//# sourceMappingURL=MechanismTimelineController.js.map
