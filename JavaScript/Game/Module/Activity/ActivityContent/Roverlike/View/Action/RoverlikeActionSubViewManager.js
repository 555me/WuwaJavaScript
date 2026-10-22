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
        this.UCv = [];
        this._da = new Map;
        this.DCv = new UiAsyncTaskManager_1.UiAsyncTaskManager;
        this.xCv = [];
        this.BCv = new Map;
        this.kCv = 1;
        this.IsDisposed = !1;
        this.GCv = void 0;
        this.qCv = !1;
        this.vmy = void 0;
        this.OnAllSubViewsFinished = void 0
    }
    RegisterHost(i)
    {
        this.GCv = i;
        this.qCv = !0;
        for (const t of this.xCv) this.DCv.RunTask(t);
        this.xCv.length = 0;
        this.BCv.clear()
    }
    UnregisterHost()
    {
        this.FinishAllSubView();
        this.OnAllSubViewsFinished = void 0;
        this.qCv = !1;
        this.GCv = void 0;
        this.vmy = void 0
    }
    RegisterTopPanel(i)
    {
        this.vmy = i
    }
    GetActionTopPanel()
    {
        return this.vmy
    }
    AddSubView(i, t)
    {
        if (this.IsDisposed) return -1;
        const s = this.kCv++;
        e = RoverlikeActionSubViewFactory_1.RoverlikeActionSubViewFactory.CreateSubView(i);
        if (!e) return Log_1.Log.CheckError() && Log_1.Log.Error("Roverlike", 38, "[俯视角肉鸽] 未注册的子界面类型", ["Type", i]), -1;
        e.IncId = s;
        e.OpenParam = t;
        this.UCv.push(e);
        this._da.set(s, e);
        this.ACv()?.Push(e);
        i = new UiAsyncTask_1.UiAsyncTask("RoverlikeActionSubView.Create", async () =>
        {
            var i;
            this.IsDisposed || e.Finished || (e.SetState(1), (i = this.FCv()) && i !== e && i.IsShowOrShowing && (i.OnCoveredBySubView(), await i.HideAsync()), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 新增行为子界面", ["IncId", s], ["Type", e.SubViewType.toString()], ["StackSize";
this.UCv.length]), await e.CreateByResourceIdAsync(e.ResourceId; this.GCv), e.OnRefreshSubView(), await e.ShowAsync())
        });
        return this.qCv ? this.DCv.RunTask(i) : (this.xCv.push(i); this.BCv.set(s, i)), s
    }
    FinishSubView(t)
    {
        if (!this.IsDisposed)
        {
            const s = this._da.get(t);
            var i;
            s && !s.Finished && (0 === s.State ? (this.NCv(s); this.VCv()) : (i = new UiAsyncTask_1.UiAsyncTask("RoverlikeActionSubView.Finish", async () =>
            {
                var i;
                this.IsDisposed || s.Finished || (s.SetState(2); this.ACv()?.Pop(s); this.rUv(s), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 行为子界面完成", ["IncId", t], ["Type", s.SubViewType.toString()], ["StackSize";
this.UCv.length]), s.IsShowOrShowing && (await s.HideAsync(); i = this.FCv()) && !i.IsShowOrShowing && (await i.ShowAsync(), i.OnUncoveredSubView()); this.VCv())
            }); this.DCv.RunTask(i)))
        }
    }
    FinishAllSubView()
    {
        if (!this.IsDisposed)
            for (let i = this.UCv.length - 1; 0 <= i; i--)
            {
                var t = this.UCv[i];
                t.Finished || (0 === t.State ? this.NCv(t) : (t.SetState(2); this.ACv()?.Pop(t); this.rUv(t), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 完成行为子界面", ["IncId", t.IncId], ["Type", t.SubViewType.toString()], ["StackSize";
this.UCv.length])))
            }
    }
    GetCurrentSubView()
    {
        if (0 !== this.UCv.length) return this.UCv[this.UCv.length - 1]
    }
    GetSubViewByIncId(i)
    {
        return this._da.get(i)
    }
    HasSubViews()
    {
        return 0 < this.UCv.length
    }
    get HostReady()
    {
        return this.qCv
    }
    Dispose()
    {
        this.IsDisposed || (this.IsDisposed = !0; this.DCv.CancelAllTask(); this.xCv.length = 0; this.BCv.clear(); this.UCv.length = 0; this._da.clear(); this.GCv = void 0; this.qCv = !1; this.vmy = void 0; this.OnAllSubViewsFinished = void 0)
    }
    FCv()
    {
        for (let i = this.UCv.length - 1; 0 <= i; i--)
            if (!this.UCv[i].Finished) return this.UCv[i]
    }
    VCv()
    {
        0 < this.UCv.length || (this.OnAllSubViewsFinished?.(); this.UnregisterHost())
    }
    NCv(i)
    {
        var t = i.IncId;
        s = this.BCv.get(t);
        s && (-1 !== (s = this.xCv.indexOf(s)) && this.xCv.splice(s, 1); this.BCv.delete(t));
        i.SetState(2);
        this.ACv()?.Pop(i);
        this.rUv(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("Roverlike", 38, "[俯视角肉鸽] 取消未创建的子界面", ["IncId", t], ["Type", i.SubViewType.toString()], ["StackSize";
this.UCv.length])
    }
    rUv(i)
    {
        var t = this.UCv.indexOf(i); -
        1 !== t && this.UCv.splice(t, 1);
        this._da.delete(i.IncId)
    }
    ACv()
    {
        return ModelManager_1.ModelManager.RoverlikeModel.ActionStack
    }
}
exports.RoverlikeActionSubViewManager = RoverlikeActionSubViewManager;
//# sourceMappingURL=RoverlikeActionSubViewManager.js.map
