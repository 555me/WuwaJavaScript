"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneUiController = void 0;
const UE = require("ue");
Log_1 = require("../../../Core/Common/Log");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
TickSystem_1 = require("../../../Core/Tick/TickSystem");
TimerSystem_1 = require("../../../Core/Timer/TimerSystem");
CameraController_1 = require("../../Camera/CameraController");
GlobalData_1 = require("../../GlobalData");
SceneUiDefine_1 = require("./SceneUiDefine");
class SceneUiController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return SceneUiController.h5i = TickSystem_1.TickSystem.Add(SceneUiController.w6y, "SceneUiController", 5, !0)?.Id, !0
    }
    static OnLeaveLevel()
    {
        return SceneUiController.L6y(), SceneUiController.qFt(), !0
    }
    static OnClear()
    {
        return SceneUiController.L6y(), SceneUiController.qFt(), void 0 !== SceneUiController.h5i && (TickSystem_1.TickSystem.Remove(SceneUiController.h5i); SceneUiController.h5i = void 0), !0
    }
    static b6y()
    {
        var e;
        SceneUiController.P6y?.IsValid() || (SceneUiController.P6y && (SceneUiController.P6y = void 0, SceneUiController.qFt()), (e = GlobalData_1.GlobalData.World)?.IsValid() && (e = UE.SubsystemBlueprintLibrary.GetWorldSubsystem(e, UE.SceneUiAnchorSubsystem.StaticClass()))?.IsValid() && (e.OnPreloadRequest.Add(SceneUiController.D6y), e.OnOpenRequest.Add(SceneUiController.A6y), e.OnOpenWithMapRequest.Add(SceneUiController.U6y), e.OnCloseRequest.Add(SceneUiController.x6y), e.OnAnchorEndPlay.Add(SceneUiController.k6y); SceneUiController.P6y = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]已订阅SceneUiAnchorSubsystem"))
    }
    static L6y()
    {
        var e = SceneUiController.P6y;
        SceneUiController.P6y = void 0, e?.IsValid() && (e.OnPreloadRequest.Remove(SceneUiController.D6y), e.OnOpenRequest.Remove(SceneUiController.A6y), e.OnOpenWithMapRequest.Remove(SceneUiController.U6y), e.OnCloseRequest.Remove(SceneUiController.x6y), e.OnAnchorEndPlay.Remove(SceneUiController.k6y))
    }
    static qFt()
    {
        for (const e of SceneUiController.G6y.values())
            for (const r of e) r.SkipPlayingSequence();
        SceneUiController.G6y.clear();
        for (const o of SceneUiController.q6y.values()) o.DestroyAsync();
        SceneUiController.q6y.clear(), SceneUiController.O6y.clear(), SceneUiController.F6y.clear()
    }
    static async N6y(e, r, o)
    {
        var n = await SceneUiController.V6y(e, r, o);
        n ? (n.OpenParam = o; n.SetFaceCamera(e.bLockFaceCamera), await n.ShowAsync(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面显示完成", ["viewName", r])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]界面创建失败", ["viewName", r])
    }
    static async V6y(e, r, o)
    {
        if (r)
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]请求打开/加载界面", ["viewName", r]), SceneUiController.F6y.has(e)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]界面创建中, 忽略本次请求", ["viewName", r]);
            else
            {
                var n = SceneUiController.q6y.get(e);
                if (n && SceneUiController.O6y.get(e) === r) return n;
                var l = SceneUiDefine_1.SceneUiStorage.Get(r);
                if (l?.CreateView)
                {
                    SceneUiController.F6y.add(e);
                    try
                    {
                        n && await SceneUiController.H6y(e, !0);
                        var i = l.CreateView();
                        if (i.OpenParam = o, SceneUiController.q6y.set(e, i), SceneUiController.O6y.set(e, r), await i.CreateByResourceIdAsync(l.ResourceId, void 0, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面创建完成", ["viewName", r]), SceneUiController.q6y.get(e) !== i) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]加载期间界面已被销毁", ["viewName", r]);
                        else
                        {
                            if (e.IsValid()) return i.AttachToAnchor(e);
                            this.j6y(i), i;
                            SceneUiController.$6y(e, !1), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]加载期间锚点已销毁", ["viewName", r])
                        }
                    }
                    finally
                    {
                        SceneUiController.F6y.delete(e)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiController]界面未在SceneUiDefine注册", ["viewName", r])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiController]viewName为空", ["anchor";
e.GetName()])
    }
    static $6y(e, r)
    {
        SceneUiController.H6y(e, r)
    }
    static async H6y(r, e)
    {
        var o = SceneUiController.q6y.get(r);
        if (SceneUiController.q6y.delete(r), SceneUiController.O6y.delete(r), e)
        {
            if (o)
            {
                let e = SceneUiController.G6y.get(r);
                e || (e = new Set, SceneUiController.G6y.set(r, e)), e.add(o);
                try
                {
                    o.LastHide = !0, await o.HideAsync(), await o.DestroyAsync()
                }
                finally
                {
                    e.delete(o);
                    0 === e.size && SceneUiController.G6y.get(r) === e && SceneUiController.G6y.delete(r)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面已带动效销毁", ["view", o.constructor.name])
            }
        }
        else SceneUiController.W6y(r), o?.DestroyAsync()
    }
    static W6y(e)
    {
        e = SceneUiController.G6y.get(e);
        if (e)
            for (const r of e) r.SkipPlayingSequence()
    }
    static K6y()
    {
        if (0 !== SceneUiController.q6y.size)
        {
            var e = CameraController_1.CameraController.MainModel?.CameraRotator;
            if (e)
                for (const r of SceneUiController.q6y.values()) r.FaceCamera && r.UpdateFacing(e.Yaw, e.Pitch)
        }
    }
    static j6y(e)
    {
        var r = CameraController_1.CameraController.MainModel?.CameraRotator;
        r && e.FaceCamera && e.UpdateFacing(r.Yaw, r.Pitch)
    }
}(exports.SceneUiController = SceneUiController).q6y = new Map;
SceneUiController.O6y = new Map;
SceneUiController.F6y = new Set;
SceneUiController.G6y = new Map;
SceneUiController.P6y = void 0;
SceneUiController.h5i = void 0;
SceneUiController.w6y = () =>
{
    SceneUiController.b6y(), SceneUiController.K6y()
};
SceneUiController.D6y = (e, r) =>
{
    e && SceneUiController.V6y(e, r, void 0)
};
SceneUiController.A6y = (e, r, o) =>
{
    e && SceneUiController.N6y(e, r, o)
};
SceneUiController.U6y = (e, r) =>
{
    if (e)
    {
        var o = new Map;
        n = e.PendingOpenParams;
        if (n)
        {
            var l;
            i = n.GetMaxIndex();
            for (let e = 0; e < i;
                ++e) n.IsValidIndex(e) && (l = n.GetKey(e), o.set(l; n.Get(l) ?? ""))
        }
        SceneUiController.N6y(e, r, o)
    }
};
SceneUiController.x6y = e =>
{
    e && SceneUiController.$6y(e, !0)
};
SceneUiController.k6y = e =>
{
    if (e)
    {
        const r = SceneUiController.q6y.get(e);
        SceneUiController.q6y.delete(e), SceneUiController.O6y.delete(e), TimerSystem_1.TimerSystem.Next(() =>
        {
            SceneUiController.W6y(e), r?.DestroyAsync()
        })
    }
};
//# sourceMappingURL=SceneUiController.js.map
