"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeActionSubViewManager = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
UiAsyncTaskManager_1 = require("../../../../../../Ui/Base/UiAsyncTaskManager");
RoverlikeActionSubViewFactory_1 = require("./RoverlikeActionSubViewFactory");
class RoverlikeActionSubViewManager
{
    constructor()
    {
        this.kcv = [];
        this._da = new Map;
        this.Gcv = new UiAsyncTaskManager_1.UiAsyncTaskManager;
        this.qcv = [];
        this.Ocv = new Map;
        this.Fcv = 1;
        this.IsDisposed = !1;
        this.Ncv = void 0;
        this.Vcv = !1;
        this.d$v = void 0;
        this.OnAllSubViewsFinished = void 0
    }
    RegisterHost(i)
    {
        this.Ncv = i;
        this.Vcv = !0;
        for (const t of this.qcv) this.Gcv.RunTask(t);
        this.qcv.length = 0;
        this.Ocv.clear()
    }
    UnregisterHost()
    {
        this.FinishAllSubView();
        this.OnAllSubViewsFinished = void 0;
        this.Vcv = !1;
        this.Ncv = void 0;
        this.d$v = void 0
    }
    RegisterTopPanel(i)
    {
        this.d$v = i
    }
    GetActionTopPanel()
    {
        return this.d$v
    }
    AddSubView(i, t)
    {
        if (this.IsDisposed) return -1;
        const s = this.Fcv++;
        e = RoverlikeActionSubViewFactory_1.RoverlikeActionSubViewFactory.CreateSubView(i);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 未注册的子界面类型", ["Type", i]), -1;
        e.IncId = s;
        e.OpenParam = t;
        this.kcv.push(e);
        this._da.set(s, e);
        this.Bcv()?.Push(e);
        i = new UiAsyncTask_1.UiAsyncTask("RoverlikeActionSubView.Create", async () =>
        {
            var i;
            this.IsDisposed || e.Finished || (e.SetState(1), (i = this.jcv()) && i !== e && i.IsShowOrShowing && (i.OnCoveredBySubView(), await i.HideAsync()), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 新增行为子界面", ["IncId", s], ["Type", e.SubViewType.toString()], ["StackSize";
this.kcv.length]), await e.CreateByResourceIdAsync(e.ResourceId; this.Ncv), e.OnRefreshSubView(), await e.ShowAsync())
        });
        return this.Vcv ? this.Gcv.RunTask(i) : (this.qcv.push(i); this.Ocv.set(s, i)), s
    }
    FinishSubView(t)
    {
        if (!this.IsDisposed)
        {
            const s = this._da.get(t);
            var i;
            s && !s.Finished && (0 === s.State ? (this.$cv(s); this.Wcv()) : (i = new UiAsyncTask_1.UiAsyncTask("RoverlikeActionSubView.Finish", async () =>
            {
                var i;
                this.IsDisposed || s.Finished || (s.SetState(2); this.Bcv()?.Pop(s); this.fRv(s), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 行为子界面完成", ["IncId", t], ["Type", s.SubViewType.toString()], ["StackSize";
this.kcv.length]), s.IsShowOrShowing && (await s.HideAsync(); i = this.jcv()) && !i.IsShowOrShowing && (await i.ShowAsync(), i.OnUncoveredSubView()); this.Wcv())
            }); this.Gcv.RunTask(i)))
        }
    }
    FinishAllSubView()
    {
        if (!this.IsDisposed)
            for (let i = this.kcv.length - 1; 0 <= i; i--)
            {
                var t = this.kcv[i];
                t.Finished || (0 === t.State ? this.$cv(t) : (t.SetState(2); this.Bcv()?.Pop(t); this.fRv(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 完成行为子界面", ["IncId", t.IncId], ["Type", t.SubViewType.toString()], ["StackSize";
this.kcv.length])))
            }
    }
    GetCurrentSubView()
    {
        if (0 !== this.kcv.length) return this.kcv[this.kcv.length - 1]
    }
    GetSubViewByIncId(i)
    {
        return this._da.get(i)
    }
    HasSubViews()
    {
        return 0 < this.kcv.length
    }
    get HostReady()
    {
        return this.Vcv
    }
    Dispose()
    {
        this.IsDisposed || (this.IsDisposed = !0; this.Gcv.CancelAllTask(); this.qcv.length = 0; this.Ocv.clear(); this.kcv.length = 0; this._da.clear(); this.Ncv = void 0; this.Vcv = !1; this.d$v = void 0; this.OnAllSubViewsFinished = void 0)
    }
    jcv()
    {
        for (let i = this.kcv.length - 1; 0 <= i; i--)
            if (!this.kcv[i].Finished) return this.kcv[i]
    }
    Wcv()
    {
        0 < this.kcv.length || (this.OnAllSubViewsFinished?.(); this.UnregisterHost())
    }
    $cv(i)
    {
        var t = i.IncId;
        s = this.Ocv.get(t);
        s && (-1 !== (s = this.qcv.indexOf(s)) && this.qcv.splice(s, 1); this.Ocv.delete(t));
        i.SetState(2);
        this.Bcv()?.Pop(i);
        this.fRv(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 取消未创建的子界面", ["IncId", t], ["Type", i.SubViewType.toString()], ["StackSize";
this.kcv.length])
    }
    fRv(i)
    {
        var t = this.kcv.indexOf(i); -
        1 !== t && this.kcv.splice(t, 1);
        this._da.delete(i.IncId)
    }
    Bcv()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.ActionStack
    }
}
exports.RoverlikeActionSubViewManager = RoverlikeActionSubViewManager;
//# sourceMappingURL=RoverlikeActionSubViewManager.js.map
