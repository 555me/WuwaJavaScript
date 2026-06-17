"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDailyInStageState = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
FloroRanchEntityActionSystem_1 = require("../../Entity/FloroRanchEntityActionSystem");
FloroRanchDailyTaskBase_1 = require("../Day/FloroRanchDailyTaskBase");
FloroRanchDayActionSettleTask_1 = require("../Day/FloroRanchDayActionSettleTask");
FloroRanchDaySalarySettleTask_1 = require("../Day/FloroRanchDaySalarySettleTask");
FloroRanchDayStartTask_1 = require("../Day/FloroRanchDayStartTask");
FloroRanchGachaTask_1 = require("../Day/FloroRanchGachaTask");
FloroRanchRandomEventTask_1 = require("../Day/FloroRanchRandomEventTask");
FloroRanchShopTask_1 = require("../Day/FloroRanchShopTask");
FloroRanchStageEndTask_1 = require("../Day/FloroRanchStageEndTask");
FloroRanchStageStartTask_1 = require("../Day/FloroRanchStageStartTask");
FloroRanchStateBase_1 = require("../FloroRanchStateBase");
class FloroRanchDailyInStageState extends FloroRanchStateBase_1.FloroRanchStateBase
{

    constructor()
    {

        super(...arguments);
        this.P2i = [];
        this.dlh = void 0;
        this.nCu = (a, e) =>
        {

            this.dlh ? this.dlh.TaskId !== a ? Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "OnTaskFinish 任务id不匹配") : (this.P2i.shift(); this.dlh = void 0, e && e(); this.g_u()) : Log_1.Log.CheckError() && Log_1.Log.Error("FloroRanchGamePlay", 78, "OnTaskFinish 当前任务不存在")
        };
        this.f_u = a =>
        {

            this.coc(a);
            this.g_u()
        };
        this.lqu = a =>
        {

            this._qu(a);
            this.g_u()
        }
    }
    OnEnter()
    {

        var a = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetDailyTaskList();
        this.coc(a);
        this.g_u()
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh; this.f_u), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnFloroRanchInsertTask; this.lqu)
    }
    coc(a)
    {

        for (const t of a)
        {

            var e = this.mZ(t);
            this.P2i.push(e)
        }
    }
    _qu(a)
    {

        var e = [];
        for (const o of a)
        {

            var t = this.mZ(o);
            e.push(t)
        }
        this.P2i.unshift(...e), 0 < e.length && (this.dlh && !this.dlh.IsPause && this.dlh.Pause(); this.dlh = void 0)
    }
    g_u()
    {

        var a;
        this.IsActive && !this.dlh && (a = this.P2i.length; this.dlh = 0 < a ? this.P2i[0] : void 0; this.dlh ? this.dlh.IsPause ? this.dlh.Resume() : this.dlh.IsExecuting || this.dlh.Execute() : this.qyu())
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchNextDayTaskRefresh; this.f_u), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnFloroRanchInsertTask; this.lqu)
    }
    OnExit()
    {

        this.dlh && (this.dlh.ForceFinish(); this.dlh = void 0)
    }
    qyu()
    {

        FloroRanchEntityActionSystem_1.FloroRanchEntityActionSystem.DayEnd()
    }
    mZ(a)
    {

        let e = void 0;
        switch (a.clu)
        {

            case Protocol_1.Aki.Protocol.Mlu.dlu:
                e = new FloroRanchDayStartTask_1.FloroRanchDayStartTask(a.dlu);
                break;
            case Protocol_1.Aki.Protocol.Mlu.Proto_DaySettleActions:
                e = new FloroRanchDayActionSettleTask_1.FloroRanchDayActionSettleTask(a.DSu);
                break;
            case Protocol_1.Aki.Protocol.Mlu.mlu:
                e = new FloroRanchRandomEventTask_1.FloroRanchRandomEventTask(a.DNp);
                break;
            case Protocol_1.Aki.Protocol.Mlu.glu:
                e = new FloroRanchGachaTask_1.FloroRanchGachaTask(a.glu);
                break;
            case Protocol_1.Aki.Protocol.Mlu.flu:
                e = new FloroRanchShopTask_1.FloroRanchShopTask(a.flu);
                break;
            case Protocol_1.Aki.Protocol.Mlu.Clu:
                e = new FloroRanchStageStartTask_1.FloroRanchStageStartTask(a.Clu);
                break;
            case Protocol_1.Aki.Protocol.Mlu.plu:
                e = new FloroRanchStageEndTask_1.FloroRanchStageEndTask(a.plu);
                break;
            case Protocol_1.Aki.Protocol.Mlu.ONu:
                e = new FloroRanchDaySalarySettleTask_1.FloroRanchDaySalarySettleTask(a.ONu);
                break;
            default:
                e = new FloroRanchDailyTaskBase_1.FloroRanchDailyTaskBase
        }
        return e.BindCompleteCallBack(this.nCu), e
    }
    IsExecutingTask()
    {

        return void 0 !== this.dlh
    }
}
exports.FloroRanchDailyInStageState = FloroRanchDailyInStageState;
//# sourceMappingURL=FloroRanchDailyInStageState.js.map
