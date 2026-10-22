"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PortalRenderController = exports.PortalRenderCaptureParams = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
EntitySystem_1 = require("../../../../Core/Entity/EntitySystem");
ControllerBase_1 = require("../../../../Core/Framework/ControllerBase");
FNameUtil_1 = require("../../../../Core/Utils/FNameUtil");
Quat_1 = require("../../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Transform_1 = require("../../../../Core/Utils/Math/Transform");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
EffectSystem_1 = require("../../../Effect/EffectSystem");
GlobalData_1 = require("../../../GlobalData");
PortalUtils_1 = require("../../../Utils/PortalUtils");
class PortalRenderCaptureParams
{
    constructor(r, e, o, t)
    {
        this.capture = r;
        this.sourcePortalWorld = e;
        this.targetPortalWorld = o;
        this.sourcePortalBounds = t
    }
}
exports.PortalRenderCaptureParams = PortalRenderCaptureParams;
class PortalRenderCaptureEntry
{
    constructor(r, e, o, t, l, n, a, d)
    {
        this.params = r;
        this.handle = e;
        this.ownerEntityId = o;
        this.rt = t;
        this.isDynamicRt = l;
        this.currentLevel = n;
        this.maxViewDistance = a;
        this.enabled = d
    }
}
class PortalRenderController extends ControllerBase_1.ControllerBase
{
    static RegisterCapture(r, e)
    {
        let o;
        try
        {
            PortalRenderController.yVM();
            var t = UE.KismetRenderingLibrary.CreateRenderTarget2D(GlobalData_1.GlobalData.World, PortalRenderController.eGM, PortalRenderController.eGM, 2, new UE.LinearColor(0, 0, 0, 0), !1);
            return t ? (o = new PortalRenderCaptureEntry(r, PortalRenderController.tGM, e, t, !0, void 0, PortalRenderController.iGM, !1); r.capture.TextureTarget = t, PortalRenderController.rGM.push(o), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "[PortalRenderController] 注册捕获实例", ["Handle", o.handle]), PortalRenderController.tGM++) : (PortalRenderController.SVM(), Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[PortalRenderController] 创建RT失败,注册捕获取消"), -1)
        }
        catch (r)
        {
            throw o && (0 <= (e = PortalRenderController.rGM.indexOf(o)) && PortalRenderController.rGM.splice(e, 1), PortalRenderController.MVM(o)), PortalRenderController.SVM(), r
        }
    }
    static UnregisterCapture(e)
    {
        var r;
        o = PortalRenderController.rGM.findIndex(r => r.handle === e);
        o < 0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[PortalRenderController] 注销捕获实例失败,句柄不存在", ["Handle", e]) : (r = PortalRenderController.rGM[o], PortalRenderController.MVM(r), PortalRenderController.rGM.splice(o, 1), PortalRenderController.SVM(), PortalRenderController.oGM >= PortalRenderController.rGM.length && (PortalRenderController.oGM = 0), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "[PortalRenderController] 注销捕获实例", ["Handle", e]))
    }
    static SetCaptureRenderTexture(r, e)
    {
        r = PortalRenderController.nGM(r);
        r && (PortalRenderController.MVM(r); r.rt = e; r.isDynamicRt = !1; r.params.capture.TextureTarget = e)
    }
    static SetCaptureEnabled(r, e)
    {
        r = PortalRenderController.nGM(r);
        r && (r.enabled = e)
    }
    static SetCaptureMaxViewDistance(r, e)
    {
        r = PortalRenderController.nGM(r);
        r && (r.maxViewDistance = e)
    }
    static SwitchMeshMaterialTexture(r, e, o, t)
    {
        var l;
        r = r.GetActorByKey(e)?.StaticMeshComponent;
        r ? (l = r.GetMaterial(0)) ? (r = r.CreateDynamicMaterialInstance(0, l)) ? r.SetTextureParameterValue(FNameUtil_1.FNameUtil.GetDynamicFName(o), t) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[PortalRenderController] 切换Mesh材质纹理失败,创建动态材质失败", ["MeshActorKey", e]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[PortalRenderController] 切换Mesh材质纹理失败,取不到源材质", ["MeshActorKey", e]) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[PortalRenderController] 切换Mesh材质纹理失败,取不到StaticMeshComponent", ["MeshActorKey", e])
    }
    static SwitchEffectNiagaraTexture(r, e, o, t)
    {
        r = r.GetActorByKey(e);
        return !(!r?.IsValid() || !r.EffectComponent || !(e = EffectSystem_1.EffectSystem.GetNiagaraComponent(r.EffectComponent))?.IsValid() || (e.SetVariableTypedObject(FNameUtil_1.FNameUtil.GetDynamicFName(o), UE.Texture.StaticClass(), t), 0))
    }
    static OnTick(r)
    {
        for (let r = PortalRenderController.rGM.length - 1; 0 <= r; r--)
        {
            var e = PortalRenderController.rGM[r];
            EntitySystem_1.EntitySystem.Get(e.ownerEntityId) || (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SceneItem", 40, "[PortalRenderController] 捕获实例所属实体已销毁,自动注销捕获", ["Handle", e.handle], ["OwnerEntityId", e.ownerEntityId]), PortalRenderController.UnregisterCapture(e.handle))
        }
        if (0 === PortalRenderController.rGM.length) PortalRenderController.SVM();
        else
        {
            var o = Math.min(PortalRenderController.MaxCaptureUpdatesPerTick, PortalRenderController.rGM.length);
            for (let r = 0; r < o; r++)
            {
                PortalRenderController.oGM >= PortalRenderController.rGM.length && (PortalRenderController.oGM = 0);
                var t = PortalRenderController.rGM[PortalRenderController.oGM++];
                PortalRenderController.sGM(t)
            }
        }
    }
    static OnClear()
    {
        for (const r of PortalRenderController.rGM) PortalRenderController.MVM(r);
        return PortalRenderController.rGM.length = 0, PortalRenderController.SVM();
        PortalRenderController.tGM = 1, !(PortalRenderController.oGM = 0)
    }
    static MVM(r)
    {
        var e = r.rt;
        r.isDynamicRt && e && (r.params.capture.TextureTarget === e && (r.params.capture.TextureTarget = void 0), UE.KismetRenderingLibrary.ReleaseRenderTarget2D(e); r.rt = void 0; r.isDynamicRt = !1)
    }
    static yVM()
    {
        var r, e;
        PortalRenderController.EnableRenderTargetPoolAdjustment && 0 === PortalRenderController.rGM.length && (r = UE.KismetSystemLibrary.GetConsoleVariableIntValue(PortalRenderController.EVM); PortalRenderController.IVM = r; e = Math.max(r, PortalRenderController.TVM), UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_Int(PortalRenderController.EVM, e), Log_1.Log.CheckInfo()) && Log_1.Log.Info("SceneItem", 40, "[PortalRenderController] 扩大RenderTargetPool", ["Before", r], ["After", e])
    }
    static SVM()
    {
        0 === PortalRenderController.rGM.length && void 0 !== PortalRenderController.IVM && (UE.KuroStaticLibrary.SetConsoleVariableWithCurrentPriority_Int(PortalRenderController.EVM, PortalRenderController.IVM), Log_1.Log.CheckInfo() && Log_1.Log.Info("SceneItem", 40, "[PortalRenderController] 恢复RenderTargetPool", ["Value", PortalRenderController.IVM]); PortalRenderController.IVM = void 0)
    }
    static sGM(r)
    {
        var e = PortalRenderController.aGM();
        o = PortalUtils_1.PortalUtils.ComputeCapturePerformanceLevel(r.enabled, e, r.params.sourcePortalWorld);
        r.currentLevel !== o && (r.currentLevel = o, PortalUtils_1.PortalUtils.ApplyCapturePerformance(r.params.capture, o, r.maxViewDistance)), PortalRenderController.UseOffAxisProjection ? PortalUtils_1.PortalUtils.UpdateCaptureCameraOffAxis(e, r.params.sourcePortalWorld, r.params.targetPortalWorld, r.params.sourcePortalBounds, r.params.capture, PortalRenderController.CaptureDebugEnabled) : PortalUtils_1.PortalUtils.UpdateCaptureCamera(e, r.params.sourcePortalWorld, r.params.targetPortalWorld, r.params.sourcePortalBounds, r.params.capture, PortalRenderController.CaptureDebugEnabled)
    }
    static nGM(e)
    {
        return PortalRenderController.rGM.find(r => r.handle === e)
    }
    static aGM()
    {
        var r = PortalRenderController.hGM;
        e = UE.GameplayStatics.GetPlayerCameraManager(GlobalData_1.GlobalData.World, 0);
        return e ? (PortalRenderController.lGM.FromUeVector(e.D_GetCameraLocation()), PortalRenderController._GM.FromUeRotator(e.GetCameraRotation()); r.Set(PortalRenderController.lGM, PortalRenderController._GM.Quaternion(PortalRenderController.az), Vector_1.Vector.OneVectorProxy)) : r.Reset(), r
    }
}(exports.PortalRenderController = PortalRenderController).rGM = new Array;
PortalRenderController.tGM = 1;
PortalRenderController.oGM = 0;
PortalRenderController.IVM = void 0;
PortalRenderController.MaxCaptureUpdatesPerTick = 1;
PortalRenderController.EnableRenderTargetPoolAdjustment = !1;
PortalRenderController.UseOffAxisProjection = !0;
PortalRenderController.CaptureDebugEnabled = !1;
PortalRenderController.eGM = 64;
PortalRenderController.iGM = 1;
PortalRenderController.TVM = 600;
PortalRenderController.EVM = "r.RenderTargetPoolMin";
PortalRenderController.hGM = Transform_1.Transform.Create();
PortalRenderController.lGM = Vector_1.Vector.Create();
PortalRenderController._GM = Rotator_1.Rotator.Create();
PortalRenderController.az = Quat_1.Quat.Create();
//# sourceMappingURL=PortalRenderController.js.map
