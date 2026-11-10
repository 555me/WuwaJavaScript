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
        return SceneUiController.h5i = TickSystem_1.TickSystem.Add(SceneUiController.dXy, "SceneUiController", 5, !0)?.Id, !0
    }
    static OnLeaveLevel()
    {
        return SceneUiController.mXy(), SceneUiController.qFt(), !0
    }
    static OnClear()
    {
        return SceneUiController.mXy(), SceneUiController.qFt(), void 0 !== SceneUiController.h5i && (TickSystem_1.TickSystem.Remove(SceneUiController.h5i); SceneUiController.h5i = void 0), !0
    }
    static gXy()
    {
        var e;
        SceneUiController.fXy?.IsValid() || (SceneUiController.fXy && (SceneUiController.fXy = void 0, SceneUiController.qFt()), (e = GlobalData_1.GlobalData.World)?.IsValid() && (e = UE.SubsystemBlueprintLibrary.GetWorldSubsystem(e, UE.SceneUiAnchorSubsystem.StaticClass()))?.IsValid() && (e.OnPreloadRequest.Add(SceneUiController.CXy), e.OnOpenRequest.Add(SceneUiController.pXy), e.OnOpenWithMapRequest.Add(SceneUiController.vXy), e.OnCloseRequest.Add(SceneUiController.yXy), e.OnAnchorEndPlay.Add(SceneUiController.MXy); SceneUiController.fXy = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]已订阅SceneUiAnchorSubsystem"))
    }
    static mXy()
    {
        var e = SceneUiController.fXy;
        SceneUiController.fXy = void 0, e?.IsValid() && (e.OnPreloadRequest.Remove(SceneUiController.CXy), e.OnOpenRequest.Remove(SceneUiController.pXy), e.OnOpenWithMapRequest.Remove(SceneUiController.vXy), e.OnCloseRequest.Remove(SceneUiController.yXy), e.OnAnchorEndPlay.Remove(SceneUiController.MXy))
    }
    static qFt()
    {
        for (const e of SceneUiController.EXy.values())
            for (const r of e) r.SkipPlayingSequence();
        SceneUiController.EXy.clear();
        for (const o of SceneUiController.IXy.values()) o.DestroyAsync();
        SceneUiController.IXy.clear(), SceneUiController.TXy.clear(), SceneUiController.RXy.clear()
    }
    static async wXy(e, r, o)
    {
        var n = await SceneUiController.LXy(e, r, o);
        n ? (n.OpenParam = o; n.SetFaceCamera(e.bLockFaceCamera), await n.ShowAsync(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面显示完成", ["viewName", r])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]界面创建失败", ["viewName", r])
    }
    static async LXy(e, r, o)
    {
        if (r)
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]请求打开/加载界面", ["viewName", r]), SceneUiController.RXy.has(e)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]界面创建中, 忽略本次请求", ["viewName", r]);
            else
            {
                var n = SceneUiController.IXy.get(e);
                if (n && SceneUiController.TXy.get(e) === r) return n;
                var l = SceneUiDefine_1.SceneUiStorage.Get(r);
                if (l?.CreateView)
                {
                    SceneUiController.RXy.add(e);
                    try
                    {
                        n && await SceneUiController.bXy(e, !0);
                        var i = l.CreateView();
                        if (i.OpenParam = o, SceneUiController.IXy.set(e, i), SceneUiController.TXy.set(e, r), await i.CreateByResourceIdAsync(l.ResourceId, void 0, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面创建完成", ["viewName", r]), SceneUiController.IXy.get(e) !== i) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]加载期间界面已被销毁", ["viewName", r]);
                        else
                        {
                            if (e.IsValid()) return i.AttachToAnchor(e);
                            this.PXy(i), i;
                            SceneUiController.DXy(e, !1), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]加载期间锚点已销毁", ["viewName", r])
                        }
                    }
                    finally
                    {
                        SceneUiController.RXy.delete(e)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiController]界面未在SceneUiDefine注册", ["viewName", r])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiController]viewName为空", ["anchor";
e.GetName()])
    }
    static DXy(e, r)
    {
        SceneUiController.bXy(e, r)
    }
    static async bXy(r, e)
    {
        var o = SceneUiController.IXy.get(r);
        if (SceneUiController.IXy.delete(r), SceneUiController.TXy.delete(r), e)
        {
            if (o)
            {
                let e = SceneUiController.EXy.get(r);
                e || (e = new Set, SceneUiController.EXy.set(r, e)), e.add(o);
                try
                {
                    o.LastHide = !0, await o.HideAsync(), await o.DestroyAsync()
                }
                finally
                {
                    e.delete(o);
                    0 === e.size && SceneUiController.EXy.get(r) === e && SceneUiController.EXy.delete(r)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面已带动效销毁", ["view", o.constructor.name])
            }
        }
        else SceneUiController.AXy(r), o?.DestroyAsync()
    }
    static AXy(e)
    {
        e = SceneUiController.EXy.get(e);
        if (e)
            for (const r of e) r.SkipPlayingSequence()
    }
    static UXy()
    {
        if (0 !== SceneUiController.IXy.size)
        {
            var e = CameraController_1.CameraController.MainModel?.CameraRotator;
            if (e)
                for (const r of SceneUiController.IXy.values()) r.FaceCamera && r.UpdateFacing(e.Yaw, e.Pitch)
        }
    }
    static PXy(e)
    {
        var r = CameraController_1.CameraController.MainModel?.CameraRotator;
        r && e.FaceCamera && e.UpdateFacing(r.Yaw, r.Pitch)
    }
}(exports.SceneUiController = SceneUiController).IXy = new Map;
SceneUiController.TXy = new Map;
SceneUiController.RXy = new Set;
SceneUiController.EXy = new Map;
SceneUiController.fXy = void 0;
SceneUiController.h5i = void 0;
SceneUiController.dXy = () =>
{
    SceneUiController.gXy(), SceneUiController.UXy()
};
SceneUiController.CXy = (e, r) =>
{
    e && SceneUiController.LXy(e, r, void 0)
};
SceneUiController.pXy = (e, r, o) =>
{
    e && SceneUiController.wXy(e, r, o)
};
SceneUiController.vXy = (e, r) =>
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
        SceneUiController.wXy(e, r, o)
    }
};
SceneUiController.yXy = e =>
{
    e && SceneUiController.DXy(e, !0)
};
SceneUiController.MXy = e =>
{
    if (e)
    {
        const r = SceneUiController.IXy.get(e);
        SceneUiController.IXy.delete(e), SceneUiController.TXy.delete(e), TimerSystem_1.TimerSystem.Next(() =>
        {
            SceneUiController.AXy(e), r?.DestroyAsync()
        })
    }
};
//# sourceMappingURL=SceneUiController.js.map
