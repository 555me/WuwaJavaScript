"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GamepadPsFeedbackData = void 0;
const Log_1 = require("../../../Core/Common/Log");
class FeedbackInfo
{

    constructor(e, a, s)
    {

        this.Reason = void 0;
        this.Mode = void 0;
        this.Path = void 0;
        this.Reason = e;
        this.Mode = a;
        this.Path = s
    }
}
class GamepadPsFeedbackData
{

    constructor()
    {

        this.Z_d = new Map
    }
    AddFeedbackReason(e, a, s)
    {

        let o = this.Z_d.get(e);
        o ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("PsGamepadFeedback", 10, "刷新Ps5手柄高级震动", ["reason", e], ["mode", a], ["path", s]); o.Mode = a; o.Path = s) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("PsGamepadFeedback", 10, "添加Ps5手柄高级震动", ["reason", e], ["mode", a], ["path", s]); o = new FeedbackInfo(e, a, s));
        this.Z_d.set(e, o)
    }
    RemoveFeedbackReason(e)
    {

        var a = this.Z_d.delete(e);
        return a && Log_1.Log.CheckInfo() && Log_1.Log.Info("PsGamepadFeedback", 10, "移除Ps5手柄高级震动", ["reason", e]), a
    }
    ClearFeedbackReason()
    {

        Log_1.Log.CheckInfo() && Log_1.Log.Info("PsGamepadFeedback", 10, "清除Ps5手柄高级震动");
        this.Z_d.clear()
    }
    GetLastFeedbackInfo()
    {

        var e;
        if (!(this.Z_d.size <= 0)) return e = (e = Array.from(this.Z_d.keys()))[e.length - 1];
        this.Z_d.get(e)
    }
}
exports.GamepadPsFeedbackData = GamepadPsFeedbackData;
//# sourceMappingURL=GamepadPsFeedbackData.js.map
