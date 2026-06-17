"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchAsyncActionBase = void 0;
const CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log");
class FloroRanchAsyncActionBase {
    constructor() {
        this.ActionState = 0, this.mPu = void 0, this.ActionId = 0, this.ActionId = ++FloroRanchAsyncActionBase.f_r
    }
    async ExecuteAction() {
        try {
            this.ActionState = 1, await this.OnExecute(), this.ActionState = 3
        } catch (o) {
            o instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("FloroRanchGamePlay", 58,
                    "FloroRanchAction Execute异常", o, ["error", o.message]) : Log_1.Log.CheckError() && Log_1.Log
                .Error("FloroRanchGamePlay", 58, "FloroRanchAction Execute异常", ["error", o])
        }
    }
    async OnExecute() {}
    Pause() {
        2 === this.ActionState ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, this
                .constructor.name + " action is already paused") : void 0 !== this.mPu ? Log_1.Log.CheckError() &&
            Log_1.Log.Error("FloroRanchGamePlay", 58, this.constructor.name + " PausePromise is already defined") :
            (Log_1.Log.CheckInfo() && Log_1.Log.Info("FloroRanchGamePlay", 58, this.constructor.name + " Pause", [
                "ActionId", this.ActionId
            ]), this.OnPause(), this.ActionState = 2, this.mPu = new CustomPromise_1.CustomPromise)
    }
    OnPause() {}
    async WaitIfPause() {
        void 0 !== this.mPu && await this.mPu.Promise
    }
    IsPause() {
        return 2 === this.ActionState
    }
    IsExit() {
        return 4 === this.ActionState
    }
    Resume() {
        2 !== this.ActionState ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, this
                .constructor.name + " action is not paused", ["ActionId", this.ActionId]) : void 0 === this.mPu ?
            Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 58, this.constructor.name +
                " PausePromise is undefined") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("FloroRanchGamePlay", 58,
                    this.constructor.name + " Resume", ["ActionId", this.ActionId]), this.OnResume(), this
                .ActionState = 1, this.mPu.SetResult(void 0), this.mPu = void 0)
    }
    OnResume() {}
    Exit() {
        this.OnExit(), this.ActionState = 4, void 0 !== this.mPu && (this.mPu.SetResult(void 0), this.mPu = void 0)
    }
    OnExit() {}
}(exports.FloroRanchAsyncActionBase = FloroRanchAsyncActionBase)
.f_r = 0;
//# sourceMappingURL=FloroRanchAsyncActionBase.js.map
