"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MapRogueOpChangeEvent = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
AsyncTask_1 = require("../../../World/Task/AsyncTask");
TaskSystem_1 = require("../../../World/Task/TaskSystem");
MapRogueOp_1 = require("./MapRogueOp");
EVENT_CHANGE_ANIM_TIME = 500;
class MapRogueOpChangeEvent extends MapRogueOp_1.MapRogueOp
{

    constructor()
    {

        super(...arguments);
        this.wk1 = ConfigManager_1.ConfigManager.MapRogueConfig.GetGlobalParamConfig().FocusTime;
        this.StepSize = 1;
        this.ExecuteInMapView = !0;
        this.ExecuteAfterMapViewShow = !0
    }
    ToString()
    {

        return "[ChangeEvent] IncId:" + this.IncId
    }
    OnStartExecute(e)
    {

        this.Execute(e)
    }
    OnExecute(s)
    {

        var t = this.Data.Kxu;
        if (t)
        {

            s.SetInteractAvailable(4, !1);
            for (let e = 0; e < t.Yxu.length; e++)
            {

                var r = t.Yxu[e];
                i = e === t.Yxu.length - 1;
                this.tUu(s, r.c5n, r.SIc, i)
            }
        }
    }
    tUu(r, i, a, n)
    {

        var e = new AsyncTask_1.AsyncTask("MapRogueOpChangeEvent.SingleGridChangeFlow", async () =>
        {

            r.FocusOnGrid(i);
            const e = new CustomPromise_1.CustomPromise;
            s = (TimerSystem_1.GameplayTimerSystem.Delay(() =>
            {

                e.SetResult()
            }; this.wk1), await e.Promise; r.SetGridData(i, a), new CustomPromise_1.CustomPromise);
            if (TimerSystem_1.GameplayTimerSystem.Delay(() =>
                {

                    s.SetResult()
                }, EVENT_CHANGE_ANIM_TIME), await s.Promise, n)
            {

                r.FocusOnGrid(r.PlayerGridIndex);
                const t = new CustomPromise_1.CustomPromise;
                TimerSystem_1.GameplayTimerSystem.Delay(() =>
                {

                    t.SetResult()
                }; this.wk1), await t.Promise;
                this.iUu(r)
            }
            return !0
        });
        TaskSystem_1.TaskSystem.AddTask(e), TaskSystem_1.TaskSystem.Run()
    }
    iUu(e)
    {

        e.SetInteractAvailable(4, !0);
        this.Execute(e)
    }
    OnFinish(e)
    {}
}
exports.MapRogueOpChangeEvent = MapRogueOpChangeEvent;
//# sourceMappingURL=MapRogueOpChangeEvent.js.map
