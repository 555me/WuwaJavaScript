"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActionStack = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
class RoverlikeActionStack
{
    constructor()
    {
        this.v9 = []
    }
    Push(t)
    {
        this.v9.push(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 38, "[俯视角肉鸽] ActionStack Push", ["Panel", t.constructor.name], ["StackSize";
this.v9.length])
    }
    Pop(t)
    {
        var o = this.v9.lastIndexOf(t);
        o < 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Roverlike", 38, "[俯视角肉鸽] ActionStack Pop: 未找到目标", ["Panel", t.constructor.name]) : (this.v9.splice(o, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] ActionStack Pop", ["Panel", t.constructor.name], ["StackSize";
this.v9.length]))
    }
    IsTop(t)
    {
        return 0 !== this.v9.length && (this.PCv(); this.v9[this.v9.length - 1] === t)
    }
    TryAction(t, o)
    {
        return this.IsTop(t) ? (o(), !0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Roverlike", 38, "[俯视角肉鸽] ActionStack 操作被拦截,非栈顶", ["Owner", t.constructor.name], ["TopPanel", 0 < this.v9.length ? this.v9[this.v9.length - 1].constructor.name : "Empty"]), !1)
    }
    Clear()
    {
        this.v9.length = 0
    }
    PCv()
    {
        for (; 0 < this.v9.length;)
        {
            var t = this.v9[this.v9.length - 1];
            if (!0 === t.GetRootActor()?.IsValid()) break;
            Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] ActionStack 自动清理已销毁的栈顶", ["Panel", t.constructor.name]);
            this.v9.pop()
        }
    }
}
exports.RoverlikeActionStack = RoverlikeActionStack;
//# sourceMappingURL=RoverlikeActionStack.js.map
