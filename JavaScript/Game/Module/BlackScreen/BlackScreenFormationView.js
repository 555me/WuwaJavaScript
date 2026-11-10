"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BlackScreenFormationView = void 0;
const Log_1 = require("../../../Core/Common/Log");
LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer");
LguiUtil_1 = require("../Util/LguiUtil");
BlackScreenViewBase_1 = require("./BlackScreenViewBase");
BlackScreenViewData_1 = require("./BlackScreenViewData");
class BlackScreenFormationView extends BlackScreenViewBase_1.BlackScreenViewBase
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0;
        this.C0t = new BlackScreenViewData_1.BlackScreenViewData;
        this.f0t = e =>
        {
            "Start" === e ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 110, "编队过渡幕开始动画结束", ["动画名称", e]); this.o8y()) : "Close" === e && (Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 110, "编队过渡幕关闭动画结束", ["动画名称", e]); this.SetUiActive(!1); this.n8y())
        };
        this.A0t = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 110, "开始显示特殊过渡幕");
            this.SetUiActive(!0);
            this.o8y()
        };
        this.p0t = () =>
        {
            this.SPe.StopCurrentSequence(!0, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 110, "开始显示特殊过渡幕", ["动画名称", "Start"]);
            this.SetUiActive(!0);
            this.SPe.PlayLevelSequenceByName("Start")
        };
        this.P0t = () =>
        {
            this.SPe.StopCurrentSequence(!0, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 110, "开始隐藏特殊过渡幕");
            this.SetUiActive(!1);
            this.n8y()
        };
        this.M0t = () =>
        {
            this.SPe.StopCurrentSequence(!0, !0), Log_1.Log.CheckInfo() && Log_1.Log.Info("BlackScreen", 110, "开始隐藏特殊过渡幕", ["动画名称", "Close"]);
            this.SPe.PlayLevelSequenceByName("Close")
        }
    }
    OnStart()
    {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.f0t);
        this.C0t.RegisterStateDelegate(1; this.A0t);
        this.C0t.RegisterStateDelegate(2; this.p0t);
        this.C0t.RegisterStateDelegate(3; this.P0t);
        this.C0t.RegisterStateDelegate(4; this.M0t), LguiUtil_1.LguiUtil.SetActorIsPermanent(this.RootActor, !0, !0);
        this.C0t.TriggerCurrentStateDelegate()
    }
    OnBeforeDestroy()
    {
        this.SPe?.Clear();
        this.ResetPromiseData()
    }
    o8y()
    {
        this.ShowPromise?.IsPending() && this.FinishShowPromise()
    }
    n8y()
    {
        this.HidePromise?.IsPending() && this.FinishHidePromise()
    }
    ShowTemp(e, i)
    {
        this.CreateShowPromise();
        this.C0t.SwitchState("None" !== e ? 2 : 1)
    }
    HideTemp(e)
    {
        this.CreateHidePromise();
        this.C0t.SwitchState("None" !== e ? 4 : 3)
    }
}
exports.BlackScreenFormationView = BlackScreenFormationView;
//# sourceMappingURL=BlackScreenFormationView.js.map
