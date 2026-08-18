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
CameraController_1 = require("../../Camera/CameraController");
GlobalData_1 = require("../../GlobalData");
SceneUiDefine_1 = require("./SceneUiDefine");
class SceneUiController extends ControllerBase_1.ControllerBase
{
    static OnInit()
    {
        return SceneUiController.h5i = TickSystem_1.TickSystem.Add(SceneUiController._dy, "SceneUiController", 5, !0)?.Id, !0
    }
    static OnLeaveLevel()
    {
        return SceneUiController.udy(), SceneUiController.qFt(), !0
    }
    static OnClear()
    {
        return SceneUiController.udy(), SceneUiController.qFt(), void 0 !== SceneUiController.h5i && (TickSystem_1.TickSystem.Remove(SceneUiController.h5i); SceneUiController.h5i = void 0), !0
    }
    static cdy()
    {
        var e;
        SceneUiController.ddy?.IsValid() || (SceneUiController.ddy && (SceneUiController.ddy = void 0, SceneUiController.qFt()), (e = GlobalData_1.GlobalData.World)?.IsValid() && (e = UE.SubsystemBlueprintLibrary.GetWorldSubsystem(e, UE.SceneUiAnchorSubsystem.StaticClass()))?.IsValid() && (e.OnPreloadRequest.Add(SceneUiController.mdy), e.OnOpenRequest.Add(SceneUiController.gdy), e.OnOpenWithMapRequest.Add(SceneUiController.fdy), e.OnCloseRequest.Add(SceneUiController.Cdy), e.OnAnchorEndPlay.Add(SceneUiController.vdy); SceneUiController.ddy = e, Log_1.Log.CheckInfo()) && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]已订阅SceneUiAnchorSubsystem"))
    }
    static udy()
    {
        var e = SceneUiController.ddy;
        SceneUiController.ddy = void 0, e?.IsValid() && (e.OnPreloadRequest.Remove(SceneUiController.mdy), e.OnOpenRequest.Remove(SceneUiController.gdy), e.OnOpenWithMapRequest.Remove(SceneUiController.fdy), e.OnCloseRequest.Remove(SceneUiController.Cdy), e.OnAnchorEndPlay.Remove(SceneUiController.vdy))
    }
    static qFt()
    {
        for (const e of SceneUiController.ydy.values())
            for (const r of e) r.SkipPlayingSequence();
        SceneUiController.ydy.clear();
        for (const o of SceneUiController.Sdy.values()) o.DestroyAsync();
        SceneUiController.Sdy.clear(), SceneUiController.Mdy.clear(), SceneUiController.Edy.clear()
    }
    static async Idy(e, r, o)
    {
        var n = await SceneUiController.Tdy(e, r, o);
        n ? (n.OpenParam = o; n.SetFaceCamera(e.bLockFaceCamera), await n.ShowAsync(), Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面显示完成", ["viewName", r])) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]界面创建失败", ["viewName", r])
    }
    static async Tdy(e, r, o)
    {
        if (r)
            if (Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]请求打开/加载界面", ["viewName", r]), SceneUiController.Edy.has(e)) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]界面创建中, 忽略本次请求", ["viewName", r]);
            else
            {
                var n = SceneUiController.Sdy.get(e);
                if (n && SceneUiController.Mdy.get(e) === r) return n;
                var l = SceneUiDefine_1.SceneUiStorage.Get(r);
                if (l?.CreateView)
                {
                    SceneUiController.Edy.add(e);
                    try
                    {
                        n && await SceneUiController.Rdy(e, !0);
                        var i = l.CreateView();
                        if (i.OpenParam = o, SceneUiController.Sdy.set(e, i), SceneUiController.Mdy.set(e, r), await i.CreateByResourceIdAsync(l.ResourceId, void 0, !1), Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面创建完成", ["viewName", r]), SceneUiController.Sdy.get(e) !== i) Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]加载期间界面已被销毁", ["viewName", r]);
                        else
                        {
                            if (e.IsValid()) return i.AttachToAnchor(e);
                            this.Ldy(i), i;
                            SceneUiController.wdy(e, !1), Log_1.Log.CheckWarn() && Log_1.Log.Warn("Scene3dUi", 75, "[SceneUiController]加载期间锚点已销毁", ["viewName", r])
                        }
                    }
                    finally
                    {
                        SceneUiController.Edy.delete(e)
                    }
                }
                else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiController]界面未在SceneUiDefine注册", ["viewName", r])
            }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Scene3dUi", 75, "[SceneUiController]viewName为空", ["anchor";
e.GetName()])
    }
    static wdy(e, r)
    {
        SceneUiController.Rdy(e, r)
    }
    static async Rdy(r, e)
    {
        var o = SceneUiController.Sdy.get(r);
        if (SceneUiController.Sdy.delete(r), SceneUiController.Mdy.delete(r), e)
        {
            if (o)
            {
                let e = SceneUiController.ydy.get(r);
                e || (e = new Set, SceneUiController.ydy.set(r, e)), e.add(o);
                try
                {
                    o.LastHide = !0, await o.HideAsync(), await o.DestroyAsync()
                }
                finally
                {
                    e.delete(o);
                    0 === e.size && SceneUiController.ydy.get(r) === e && SceneUiController.ydy.delete(r)
                }
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Scene3dUi", 75, "[SceneUiController]界面已带动效销毁", ["view", o.constructor.name])
            }
        }
        else SceneUiController.bdy(r), o?.DestroyAsync()
    }
    static bdy(e)
    {
        e = SceneUiController.ydy.get(e);
        if (e)
            for (const r of e) r.SkipPlayingSequence()
    }
    static Pdy()
    {
        if (0 !== SceneUiController.Sdy.size)
        {
            var e = CameraController_1.CameraController.MainModel?.CameraRotator;
            if (e)
                for (const r of SceneUiController.Sdy.values()) r.FaceCamera && r.UpdateFacing(e.Yaw, e.Pitch)
        }
    }
    static Ldy(e)
    {
        var r = CameraController_1.CameraController.MainModel?.CameraRotator;
        r && e.FaceCamera && e.UpdateFacing(r.Yaw, r.Pitch)
    }
}(exports.SceneUiController = SceneUiController).Sdy = new Map;
SceneUiController.Mdy = new Map;
SceneUiController.Edy = new Set;
SceneUiController.ydy = new Map;
SceneUiController.ddy = void 0;
SceneUiController.h5i = void 0;
SceneUiController._dy = () =>
{
    SceneUiController.cdy(), SceneUiController.Pdy()
};
SceneUiController.mdy = (e, r) =>
{
    e && SceneUiController.Tdy(e, r, void 0)
};
SceneUiController.gdy = (e, r, o) =>
{
    e && SceneUiController.Idy(e, r, o)
};
SceneUiController.fdy = (e, r) =>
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
        SceneUiController.Idy(e, r, o)
    }
};
SceneUiController.Cdy = e =>
{
    e && SceneUiController.wdy(e, !0)
};
SceneUiController.vdy = e =>
{
    e && SceneUiController.wdy(e, !1)
};
//# sourceMappingURL=SceneUiController.js.map
