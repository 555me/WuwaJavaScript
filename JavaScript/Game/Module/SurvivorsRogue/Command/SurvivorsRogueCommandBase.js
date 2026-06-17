"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SurvivorsRogueCommandBase = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
UiManager_1 = require("../../../Ui/UiManager");
AsyncTask_1 = require("../../../World/Task/AsyncTask");
TaskSystem_1 = require("../../../World/Task/TaskSystem");
SurvivorsRogueUiDefine_1 = require("../SurvivorsRogueUiDefine");
class SurvivorsRogueCommandBase
{

    constructor(e)
    {

        this.Type = e;
        this.IncId = -1;
        this.StepSize = 1;
        this.CurrentStep = -1;
        this.ViewProxy = void 0;
        this.InForeground = !1;
        this.Data = void 0;
        this.AfterDelete = !1
    }
    get IsFinished()
    {

        return this.CurrentStep >= this.StepSize
    }
    get IsStarted()
    {

        return 0 <= this.CurrentStep
    }
    ToString()
    {

        return "[Command] " + this.IncId
    }
    SetForegroundStatus(e)
    {

        var t;
        i = this.InForeground;
        i !== e && (this.InForeground = e; this.IsStarted) && !this.IsFinished && i !== (t = this.InForeground) && (t ? this.Back2Fore() : this.Fore2Back())
    }
    Update(e)
    {

        this.Data = e;
        this.IncId = this.Data.w5n;
        this.OnUpdate();
        this.ViewProxy?.Refresh()
    }
    TryStartExecute()
    {

        this.IsStarted || this.InForeground && (this.CurrentStep = 0; this.OnStartExecute())
    }
    Execute()
    {

        this.IsFinished || this.InForeground && (this.CurrentStep++; this.IsFinished ? this.$ne() : this.OnExecute())
    }
    BindView(e)
    {

        this.ViewProxy = e;
        this.OnBindView()
    }
    $ne()
    {

        this.OnFinish()
    }
    Delete()
    {

        this.OnDelete();
        this.CanCloseViewOnDelete() && this.ViewProxy?.CloseView();
        this.ViewProxy = void 0;
        this.AfterDelete = !0
    }
    RequestCommand(e, t)
    {

        this.InForeground ? ControllerHolder_1.ControllerHolder.SurvivorsRogueController.RequestCommandOperation(this.IncId, e, t) : t?.(!1)
    }
    OpenView(e, t)
    {

        const i = new SurvivorsRogueUiDefine_1.SurvivorsRogueCommandViewData(this.IncId, t);
        t ? UiManager_1.UiManager.OpenView(e, i) : (t = new AsyncTask_1.AsyncTask("SurvivorsRogueCommandBase.Open" + e, async () => (UiManager_1.UiManager.IsViewOpen(e) && await UiManager_1.UiManager.CloseViewAsync(e), await UiManager_1.UiManager.OpenViewAsync(e, i), !0)), TaskSystem_1.TaskSystem.AddTask(t), TaskSystem_1.TaskSystem.Run())
    }
    OnUpdate()
    {}
    Back2Fore()
    {}
    Fore2Back()
    {}
    OnStartExecute()
    {}
    OnExecute()
    {}
    OnFinish()
    {}
    OnDelete()
    {}
    OnBindView()
    {}
    CanCloseViewOnDelete()
    {

        return !0
    }
}
exports.SurvivorsRogueCommandBase = SurvivorsRogueCommandBase;
//# sourceMappingURL=SurvivorsRogueCommandBase.js.map
