"use strict";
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

        return `KscAction_[${

this.EntityId
}]`
    }
    async Run()
    {

        this.Promise || this.IsCancel || (this.Promise = new CustomPromise_1.CustomPromise, await this.RunContent(), await this.Promise.Promise)
    }
    Cancel()
    {

        this.IsCancel = !0;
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

        return `${

this.constructor.name
}[S: ${

this.TaskInternal?.Status
}]`
    }
    Info(s, t, ...i)
    {

        KscLog_1.KscLog.Info(s, 69, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    Warn(s, t, ...i)
    {

        KscLog_1.KscLog.Warn(s, 69, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    Error(s, t, ...i)
    {

        KscLog_1.KscLog.Error(s, 69, KscEnv_1.KscEnv.KscWorld, t, ...i)
    }
    CancelContent()
    {}
}
exports.KscActionBase = KscActionBase;
//# sourceMappingURL=KscActionBase.js.map
