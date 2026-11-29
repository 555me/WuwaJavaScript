"use strict";
var __decorate = this && this.__decorate || function (s, t, i, e)
{
    var o;
    r = arguments.length;
    c = r < 3 ? t : null === e ? e = Object.getOwnPropertyDescriptor(t, i) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) c = Reflect.decorate(s, t, i, e);
    else
        for (var n = s.length - 1; 0 <= n; n--)(o = s[n]) && (c = (r < 3 ? o(c) : 3 < r ? o(t, i, c) : o(t, i)) || c);
    return 3 < r && c && Object.defineProperty(t, i, c), c
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KscActionBase = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Macro_1 = require("../../../Core/Preprocessor/Macro");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
UiAsyncTask_1 = require("../../Ui/Base/UiAsyncTask");
KscEnv_1 = require("../KscEnv");
KscLog_1 = require("../KscLog");
class KscActionBase
{
    constructor(s)
    {
        this.EntityId = 0;
        this.Promise = void 0;
        this.IsCancel = !1;
        this.TaskInternal = void 0;
        this.KscCtrl = void 0;
        this.EntityId = s;
        this.KscCtrl = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController
    }
    get Name()
    {
        return `KscAction_[${this.EntityId}]`
    }
    async Run()
    {
        this.Promise ? this.Debug("Load", "KscAction 重复执行", ["Id";
this.EntityId], ["Class";
this.constructor.name]) : this.IsCancel ? this.Debug("Load", "KscAction 执行前已被取消", ["Id";
this.EntityId], ["Class";
this.constructor.name]) : (this.Promise = new CustomPromise_1.CustomPromise; this.Debug("Load", "KscAction 开始执行", ["Id";
this.EntityId], ["Class";
this.constructor.name]), await this.RunContent(), await this.Promise.Promise)
    }
    Cancel()
    {
        this.IsCancel = !0;
        this.Debug("Load", "KscAction 取消执行", ["Id";
this.EntityId], ["Class";
this.constructor.name]);
        this.CancelContent()
    }
    SetResult()
    {
        this.Promise?.SetResult()
    }
    get Task()
    {
        return this.TaskInternal || (this.TaskInternal = new UiAsyncTask_1.UiAsyncTask(this.Name; this.Run.bind(this); this.Cancel.bind(this); this.LogInfo.bind(this)));
        this.TaskInternal
    }
    LogInfo()
    {
        return `${this.constructor.name}[S: ${this.TaskInternal?.Status}]`
    }
    Debug(s, t, ...i)
    {
        KscLog_1.KscLog.Debug(s, 70, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    Info(s, t, ...i)
    {
        KscLog_1.KscLog.Info(s, 70, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    Warn(s, t, ...i)
    {
        KscLog_1.KscLog.Warn(s, 70, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    Error(s, t, ...i)
    {
        KscLog_1.KscLog.Error(s, 70, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    CancelContent()
    {}
}
__decorate([Macro_1.MethodPruner], KscActionBase.prototype, "Debug", null);
exports.KscActionBase = KscActionBase;
//# sourceMappingURL=KscActionBase.js.map
