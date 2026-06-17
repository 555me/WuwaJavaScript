"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MechanismEventAddTagToSelf = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    MechanismEventBase_1 = require("./MechanismEventBase");
class MechanismEventAddTagToSelf extends MechanismEventBase_1.MechanismEventBase {
    OnTrigger(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18, "MechanismEventAddTagToSelf.Trigger", [
            "eventType", this.Type
        ], ["context", this.Context])
    }
    OnStart(e) {
        e ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("LevelEvent", 18, "MechanismEventAddTagToSelf.Start", [
                "eventType", this.Type
            ], ["context", this.Context], ["eventName", this.EventName]), this.EventListenerComponent
            .AddTags(e.Tags)) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
            "MechanismEventAddTagToSelf.参数类型错误", ["context", this.Context], ["eventName", this.EventName])
    }
    OnEnd(e) {
        e ? (this.EventListenerComponent.RemoveTags(e.Tags), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "LevelEvent", 18, "MechanismEventAddTagToSelf.End", ["eventType", this.Type], ["context",
                this.Context
            ], ["eventName", this.EventName])) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 18,
            "MechanismEventAddTagToSelf.参数类型错误", ["context", this.Context], ["eventName", this.EventName])
    }
}
exports.MechanismEventAddTagToSelf = MechanismEventAddTagToSelf;
//# sourceMappingURL=MechanismEventAddTagToSelf.js.map
