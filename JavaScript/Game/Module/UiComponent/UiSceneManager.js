"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiSceneManager = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
CustomPromise_1 = require("../../../Core/Common/CustomPromise");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Stack_1 = require("../../../Core/Container/Stack");
FNameUtil_1 = require("../../../Core/Utils/FNameUtil");
Vector_1 = require("../../../Core/Utils/Math/Vector");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
TraceElementCommon_1 = require("../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
GameSettingsDefine_1 = require("../../GameSettings/GameSettingsDefine");
GameSettingsDeviceRender_1 = require("../../GameSettings/GameSettingsDeviceRender");
GameSettingsManager_1 = require("../../GameSettings/GameSettingsManager");
Global_1 = require("../../Global");
GlobalData_1 = require("../../GlobalData");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
RenderModuleController_1 = require("../../Render/Manager/RenderModuleController");
RenderUtil_1 = require("../../Render/Utils/RenderUtil");
DangoAbyssActorManager_1 = require("../Dango/DangoAbyss/DangoAbyssActorManager");
SkeletalObserverManager_1 = require("../SkeletalObserver/SkeletalObserverManager");
UiModelUtil_1 = require("../UiModel/UiModelUtil");
TsUiSceneDangoActor_1 = require("./TsUiSceneDangoActor");
UiSceneDangoActorManager_1 = require("./UiSceneDangoActorManager");
UiSceneRoleActorManager_1 = require("./UiSceneRoleActorManager");
UiSceneUtils_1 = require("./UiSceneUtils");
class UiSceneManager
{
    static Initialize()
    {
        GlobalData_1.GlobalData.SetUiState(0);
        UiSceneManager.CurUiSceneId = "", EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.ResetModuleAfterResetToBattleView, UiSceneManager.fWi)
    }
    static vNv(e)
    {
        var a = UE.KuroUiSceneSystem.GetKuroUiSceneSystem(GlobalData_1.GlobalData.World.GetWorld());
        n = ConfigManager_1.ConfigManager.UiViewConfig.GetSceneConfig(e);
        if (void 0 !== n)
        {
            var r = new Set(n.SceneList);
            for (const t of UiSceneManager.CurUiScenePathSet) r.has(t) || a.UnloadUiScene(t);
            UiSceneManager.CurUiScenePathSet = r;
            UiSceneManager.GlobalGiMainScene = n.MainScene;
            a.CurrentShowScenePath = UiSceneManager.GlobalGiMainScene, Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 87, "当前应用到GlobalGI的场景路径", ["sceneId", e], ["GlobalGiMainScene", UiSceneManager.GlobalGiMainScene])
        }
    }
    static yNv()
    {
        var e = UE.KuroUiSceneSystem.GetKuroUiSceneSystem(GlobalData_1.GlobalData.World.GetWorld());
        a = RenderModuleController_1.RenderModuleController.GetKuroUiSceneLoadOffset();
        for (const n of UiSceneManager.CurUiScenePathSet) e.PreloadUiScene(n, a.op_ToVector())
    }
    static SNv()
    {
        var e = UE.KuroUiSceneSystem.GetKuroUiSceneSystem(GlobalData_1.GlobalData.World.GetWorld());
        for (const a of UiSceneManager.CurUiScenePathSet)
            if (void 0 === e.AllStreamingLevelInfo.Get(a))
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 87, "退出3d ui 关卡，关卡不存在", ["ScenePath", a]);
                break
            } e.EndUiSceneRendering(), UiSceneManager.CurUiScenePathSet.clear();
        UiSceneManager.GlobalGiMainScene = ""
    }
    static MNv()
    {
        var e = UE.KuroUiSceneSystem.GetKuroUiSceneSystem(GlobalData_1.GlobalData.World.GetWorld());
        for (const a of UiSceneManager.CurUiScenePathSet)
            if (void 0 === e.AllStreamingLevelInfo.Get(a))
            {
                Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 87, "渲染3d ui 场景，关卡不存在", ["ScenePath", a]);
                break
            } e.StartUiSceneRendering()
    }
    static ENv(e)
    {
        return !!GlobalData_1.GlobalData.World && !(GlobalData_1.GlobalData.IsUiSceneLoading || 0 === ConfigManager_1.ConfigManager.UiViewConfig.GetScenePathList(e).length && (Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 87, "检查ui场景id配置，场景列表不存在", ["sceneId", e]), 1))
    }
    static INv(e)
    {
        var e = ConfigManager_1.ConfigManager.UiViewConfig.GetSceneConfig(e);
        void 0 !== e && (e = new UE.VectorDouble(e.WorldOffset.X, e.WorldOffset.Y, e.WorldOffset.Z), RenderModuleController_1.RenderModuleController.SetKuroUiSceneLoadOffset(e))
    }
    static mAS(e)
    {
        return !!UiSceneManager.gAS.has(e) && (void 0 === UiSceneManager.fAS && (UiSceneManager.fAS = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.clv.enable")), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.clv.enable 0"), !0)
    }
    static CAS()
    {
        void 0 !== UiSceneManager.fAS && (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.clv.enable " + UiSceneManager.fAS); UiSceneManager.fAS = void 0)
    }
    static OpenUiScene(e, a)
    {
        var n, r;
        return !!UiSceneManager.ENv(e) && (UiSceneManager.CurUiSceneId === e ? a?.() : (n = UiSceneManager.mAS(e); this.INv(e); r = RenderModuleController_1.RenderModuleController.GetKuroUiSceneLoadOffset(), UiSceneManager.vNv(e), n || UiSceneManager.CAS(), UiSceneManager.yNv(), UiSceneManager.IUy(); UiSceneManager.CurUiSceneId = e, RenderModuleController_1.RenderModuleController.UiSceneOffsetTransform.SetLocation(r); RenderModuleController_1.RenderModuleController.DebugUiSceneLoadOffset = r; RenderModuleController_1.RenderModuleController.DebugInUiSceneRendering = !0; this.LoadSuccessFunction = a, GlobalData_1.GlobalData.SetUiState(1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UiSceneStartLoad)), !0)
    }
    static SwitchUiScene(e, a)
    {
        this.SwitchUiSceneFunction = a, UiSceneManager.OpenUiScene(e, () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 44, "切换3d ui场景成功", ["sceneId", e]);
            this.SwitchUiSceneFunction?.(!0);
            this.SwitchUiSceneFunction = void 0
        }) || (Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 44, "切换3d ui场景失败", ["sceneId", e]); this.SwitchUiSceneFunction?.(!1); this.SwitchUiSceneFunction = void 0)
    }
    static async SwitchUiSceneWithBlackScreen(e, n)
    {
        if (StringUtils_1.StringUtils.IsBlank(e)) Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 44, "[UiSceneManager.SwitchUiSceneWithBlackScreen] sceneId 为空"), await n?.(!1);
        else
        {
            await ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreenAsync("Start", "SwitchScene");
            let a = !1;
            try
            {
                const t = new CustomPromise_1.CustomPromise;
                UiSceneManager.SwitchUiScene(e; e =>
                {
                    a = !0;
                    t.SetResult(e)
                });
                var r = await t.Promise;
                await n?.(r)
            }
            catch (e)
            {
                e instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("UiSceneManager", 44, "[UiSceneManager.SwitchUiSceneWithBlackScreen] 切换3d ui场景失败", e, ["error", e.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 44, "[UiSceneManager.SwitchUiSceneWithBlackScreen] 切换3d ui场景失败", ["error", e]), a || await n?.(!1)
            }
            finally
            {
                ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close", "SwitchScene")
            }
        }
    }
    static CloseUiScene()
    {
        UiSceneManager.gxo()
    }
    static TNv()
    {
        this.gxo()
    }
    static gxo()
    {
        StringUtils_1.StringUtils.IsEmpty(UiSceneManager.CurUiSceneId) || (UiSceneManager.CurUiSceneId = "", GlobalData_1.GlobalData.World && (UiSceneManager.TUy(); RenderModuleController_1.RenderModuleController.DebugInUiSceneRendering = !1; RenderModuleController_1.RenderModuleController.DebugStartShowingUiSceneRendering = !1, UiSceneManager.SNv(), UiSceneManager.CAS(), GlobalData_1.GlobalData.SetUiState(0)); this.SwitchUiSceneFunction && (this.SwitchUiSceneFunction(!1); this.SwitchUiSceneFunction = void 0); this.LoadSuccessFunction = void 0, Info_1.Info.IsPcOrGamepadPlatform()) || (GameSettingsManager_1.GameSettingsManager.ReApply(GameSettingsDefine_1.EFunction.MOBILERESOLUTION), UE.LGUIBPLibrary.FreeUnusedResourcesInRenderTargetPool(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiSceneManager", 16, "退出UI场景时，还原r.ScreenPercentage为初始值，并调用FreeUnusedResourcesInRenderTargetPool清理RT"))
    }
    static Tick()
    {
        var e;
        GlobalData_1.GlobalData.IsUiSceneLoading && (0 === (e = UE.KuroUiSceneSystem.GetKuroUiSceneSystem(GlobalData_1.GlobalData.World.GetWorld()).GetAllUiSceneLoadingState()) || 1 === e ? GlobalData_1.GlobalData.SetUiState(1) : 2 !== e || RenderModuleController_1.RenderModuleController.DebugStartShowingUiSceneRendering ? 3 === e ? (GlobalData_1.GlobalData.SetUiState(2); this.LoadSuccessFunction?.(), Info_1.Info.IsPcOrGamepadPlatform() || (UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.TemporalAA.Sharpness 1.0"), GameSettingsDeviceRender_1.GameSettingsDeviceRender.IsAndroidPlatformLowest() ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ScreenPercentage 80") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.ScreenPercentage 100"), Log_1.Log.CheckDebug() && Log_1.Log.Debug("UiSceneManager", 16, "进入UI场景时，将r.ScreenPercentage设置为100")), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UiSceneLoaded); RenderModuleController_1.RenderModuleController.DebugStartShowingUiSceneRendering = !1) : GlobalData_1.GlobalData.SetUiState(1) : (UiSceneManager.MNv(); RenderModuleController_1.RenderModuleController.DebugStartShowingUiSceneRendering = !0, GlobalData_1.GlobalData.SetUiState(1)))
    }
    static IUy()
    {
        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !0, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !1), e.GlobalPostProcessVolume) && (e.GlobalPostProcessVolume.bIsUISceneRendering = !0)
    }
    static TUy()
    {
        var e = UE.KuroGISystem.GetKuroGISystem(GlobalData_1.GlobalData.World.GetWorld());
        e && ((e = e.GetKuroGlobalGIActor()).UINeedLerpData = !1, e.GlobalUiScenePostProcess && (e.GlobalUiScenePostProcess.bEnabled = !0), e.GlobalPostProcessVolume) && (e.GlobalPostProcessVolume.bIsUISceneRendering = !1)
    }
    static fxo(e)
    {
        if (GlobalData_1.GlobalData.World) return SkeletalObserverManager_1.SkeletalObserverManager.NewSkeletalObserver(e);
        Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 16, "SpawnSkeletalObserverHandle failed, GlobalData.World is null")
    }
    static InitWeaponObserver(e = !1)
    {
        e = e ? 4 : 3;
        e = UiSceneManager.fxo(e);
        return this.pxo.Push(e), e
    }
    static GetWeaponObserver()
    {
        if (!this.pxo.Empty) return this.pxo.Peek();
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[WeaponObserverStack]为空")
    }
    static DestroyWeaponObserver(e)
    {
        this.pxo.Empty || (this.pxo.Delete(e), SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e))
    }
    static DestroyAllWeaponObserver()
    {
        for (; !this.pxo.Empty;)
        {
            var e = this.pxo.Pop();
            this.DestroyWeaponObserver(e)
        }
    }
    static InitWeaponScabbardObserver()
    {
        var e = UiSceneManager.fxo(3);
        return this.vxo.Push(e), e
    }
    static GetWeaponScabbardObserver()
    {
        if (!this.vxo.Empty) return this.vxo.Peek();
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[WeaponScabbardStack]为空")
    }
    static DestroyWeaponScabbardObserver(e)
    {
        this.vxo.Empty || (this.vxo.Delete(e), SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e))
    }
    static DestroyAllWeaponScabbardObserver()
    {
        for (; !this.vxo.Empty;)
        {
            var e = this.vxo.Pop();
            this.DestroyWeaponScabbardObserver(e)
        }
    }
    static InitPhantomObserver()
    {
        void 0 !== UiSceneManager.Mxo ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[PhantomObserver]重复初始化") : UiSceneManager.Mxo = UiSceneManager.fxo(8)
    }
    static GetPhantomObserver()
    {
        if (UiSceneManager.Mxo) return UiSceneManager.Mxo;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[PhantomObserver]未初始化")
    }
    static DestroyPhantomObserver()
    {
        UiSceneManager.Mxo && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.Mxo); UiSceneManager.Mxo = void 0)
    }
    static InitHuluObserver()
    {
        return UiSceneManager.VBd = UiSceneManager.fxo(6), UiSceneManager.VBd
    }
    static GetHuluObserver()
    {
        if (UiSceneManager.VBd) return UiSceneManager.VBd;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[HuluObserver]未初始化")
    }
    static DestroyHuluObserver()
    {
        UiSceneManager.VBd && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.VBd); UiSceneManager.VBd = void 0)
    }
    static InitHandBookObserver()
    {
        void 0 !== UiSceneManager.Exo ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[HandBookObserver]重复初始化") : UiSceneManager.Exo = UiSceneManager.fxo(8)
    }
    static GetHandBookObserver()
    {
        if (UiSceneManager.Exo) return UiSceneManager.Exo;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[HandBookObserver]未初始化")
    }
    static DestroyHandBookObserver()
    {
        UiSceneManager.Exo && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.Exo); UiSceneManager.Exo = void 0)
    }
    static InitRoleSystemRoleActor(e)
    {
        var a = this.Sxo.Peek();
        a = (a && (a.SetMoveOutActor(), Log_1.Log.CheckInfo()) && Log_1.Log.Info("UiSceneManager", 59, "InitRoleSystemRoleActor MoveOutActor", ["ActorIndex";
a.GetRoleActorIndex()]), UiSceneRoleActorManager_1.UiSceneRoleActorManager.CreateUiSceneRoleActor(e));
        return this.Sxo.Push(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 59, "InitRoleSystemRoleActor", ["ActorIndex";
a.GetRoleActorIndex()], ["UseWay", e]), a
    }
    static GetRoleSystemRoleActor()
    {
        if (!this.Sxo.Empty) return UiSceneManager.Sxo.Peek();
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[RoleSystemActorStack]为空")
    }
    static HasRoleSystemRoleActor()
    {
        return !this.Sxo.Empty
    }
    static HideRoleSystemRoleActor()
    {
        var e;
        this.Sxo.Empty || (e = UiSceneManager.Sxo.Peek().Model, UiModelUtil_1.UiModelUtil.SetVisible(e, !1))
    }
    static ShowRoleSystemRoleActor()
    {
        var e;
        this.Sxo.Empty || (e = UiSceneManager.Sxo.Peek().Model, UiModelUtil_1.UiModelUtil.SetVisible(e, !0))
    }
    static DestroyRoleSystemRoleActor(e)
    {
        let a = !1;
        n = !1;
        if (this.Sxo.Empty || (n = this.Sxo.Peek() === e, UiSceneManager.Sxo.Delete(e); e = e.GetRoleActorIndex(), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 59, "DestroyRoleSystemRoleActor", ["ActorIndex", e]); a = UiSceneRoleActorManager_1.UiSceneRoleActorManager.DestroyUiSceneRoleActor(e)), !this.Sxo.Empty && n)
        {
            const e = UiSceneManager.Sxo.Peek();
            Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 59, "DestroyRoleSystemRoleActor MoveInActor", ["ActorIndex";
e.GetRoleActorIndex()]);
            e.SetMoveInActor()
        }
        return a
    }
    static DestroyAllRoleSystemRoleActor()
    {
        for (; !this.Sxo.Empty;)
        {
            var e = this.Sxo.Pop().GetRoleActorIndex();
            UiSceneRoleActorManager_1.UiSceneRoleActorManager.DestroyUiSceneRoleActor(e)
        }
    }
    static InitRoleFormationActor(e)
    {
        var a = UiSceneRoleActorManager_1.UiSceneRoleActorManager.CreateUiSceneRoleActor(e);
        return this.QpC.push(a), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 59, "InitRoleFormationRoleActor", ["ActorIndex";
a.GetRoleActorIndex()], ["UseWay", e]), a
    }
    static DestroyRoleFormationActor(e)
    {
        var a = this.QpC.indexOf(e);
        return -1 !== a && this.QpC.splice(a, 1), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 59, "DestroyRoleFormationRoleActor", ["ActorIndex", a]), UiSceneRoleActorManager_1.UiSceneRoleActorManager.DestroyUiSceneRoleActor(e.GetRoleActorIndex())
    }
    static GetCurrentSelectFormationRoleActor()
    {
        if (-1 !== this.SelectFormationPosition) return this.GetRoleFormationActor(this.SelectFormationPosition)
    }
    static GetRoleFormationActor(a)
    {
        for (let e = this.QpC.length - 1; 0 <= e; e--)
        {
            var n = this.QpC[e];
            if (n.Model.CheckGetComponent(14).Position === a) return n
        }
    }
    static SetRoleFormationActorsVisibleExcept(e, a)
    {
        for (const r of this.QpC)
        {
            var n = r.Model?.CheckGetComponent(14)?.Position === e || a;
            r.Model && UiModelUtil_1.UiModelUtil.SetVisible(r.Model, n)
        }
    }
    static XpC()
    {
        for (const a of this.QpC)
        {
            var e = a.GetRoleActorIndex();
            UiSceneRoleActorManager_1.UiSceneRoleActorManager.DestroyUiSceneRoleActor(e)
        }
        this.QpC.length = 0
    }
    static InitGachaItemObserver()
    {
        void 0 !== UiSceneManager.MKt ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[GachaItemObserver]重复初始化") : UiSceneManager.MKt = UiSceneManager.fxo(3)
    }
    static GetGachaItemObserver()
    {
        var e = UiSceneManager.MKt;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[GachaItemObserver]未初始化")
    }
    static DestroyGachaItemObserver()
    {
        UiSceneManager.MKt && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.MKt); UiSceneManager.MKt = void 0)
    }
    static InitDreamLinkRoleSkeletalHandle()
    {
        void 0 !== UiSceneManager.deh ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("DreamLink", 35, "[DreamLinkRoleSkeletalHandle]重复初始化") : UiSceneManager.deh = UiSceneManager.fxo(10)
    }
    static GetDreamLinkRoleSkeletalHandle()
    {
        if (UiSceneManager.deh) return UiSceneManager.deh;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 35, "[DreamLinkRoleSkeletalHandle]未初始化")
    }
    static HasDreamLinkRoleSkeletalHandle()
    {
        return void 0 !== UiSceneManager.deh
    }
    static DestroyDreamLinkRoleSkeletalHandle()
    {
        UiSceneManager.deh && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.deh); UiSceneManager.deh = void 0)
    }
    static InitDreamLinkWeaponSkeletalHandle()
    {
        var e = UiSceneManager.fxo(11);
        return UiSceneManager.Hil.push(e), e
    }
    static HasDreamLinkWeaponSkeletalHandle()
    {
        return 0 < UiSceneManager.Hil.length
    }
    static DestroyAllDreamLinkWeaponSkeletalHandle()
    {
        for (const e of UiSceneManager.Hil) SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(e);
        UiSceneManager.Hil.length = 0
    }
    static CreateHandBookVision(e)
    {
        var e = ActorSystem_1.ActorSystem.Spawn(e, new UE.TransformDouble, void 0);
        a = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("MonsterCase"), 1);
        n = e?.K2_GetComponentsByClass(UE.SkeletalMeshComponent.StaticClass());
        if (n)
            for (let e = 0; e < n.Num(); e++) n.Get(e).SetTickableWhenPaused(!0);
        var r = e?.K2_GetComponentsByClass(UE.StaticMeshComponent.StaticClass());
        if (r)
            for (let e = 0; e < r.Num(); e++) r.Get(e).SetTickableWhenPaused(!0);
        var t = a.D_K2_GetActorLocation();
        a = a.K2_GetActorRotation();
        e.D_K2_SetActorLocationAndRotation(t, a, !1, void 0, !1);
        this.yxo && this.DestroyHandBookVision();
        this.yxo = e;
        this.HideHandBookVision()
    }
    static GetHandBookVision()
    {
        return this.yxo
    }
    static ShowHandBookVision()
    {
        this.tlE(!0)
    }
    static HideHandBookVision()
    {
        this.tlE(!1)
    }
    static tlE(e)
    {
        this.yxo && (e ? (this.ilE(this.yxo, !0); this.yxo.SetActorHiddenInGame(!1)) : (this.yxo.SetActorHiddenInGame(!0); this.ilE(this.yxo, !1)))
    }
    static ilE(e, a)
    {
        e.SetActorTickEnabled(a);
        var n = e.K2_GetComponentsByClass(UE.ActorComponent.StaticClass());
        for (let e = 0; e < n.Num(); e++) n.Get(e).SetComponentTickEnabled(a)
    }
    static GetHandBookCaseActor()
    {
        return UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("MonsterCase"), 1)
    }
    static DestroyHandBookVision()
    {
        this.yxo && (this.yxo.PlayEnd(), ActorSystem_1.ActorSystem.Put("UiSceneManager.DestroyHandBookVision"; this.yxo); this.yxo = void 0)
    }
    static InitVisionSkeletalHandle()
    {
        void 0 !== UiSceneManager.tHi ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Phantom", 16, "[VisionSkeletalHandle]重复初始化") : UiSceneManager.tHi = UiSceneManager.fxo(8)
    }
    static HasVisionSkeletalHandle()
    {
        return void 0 !== UiSceneManager.tHi
    }
    static GetVisionSkeletalHandle()
    {
        var e = UiSceneManager.tHi;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 16, "[VisionSkeletalHandle]未初始化")
    }
    static DestroyVisionSkeletalHandle()
    {
        UiSceneManager.tHi && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.tHi); UiSceneManager.tHi = void 0)
    }
    static InitAbyssDangoObserver()
    {
        void 0 !== UiSceneManager.xwc ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 28, "[AbyssDangoObserver]重复初始化") : UiSceneManager.xwc = UiSceneManager.fxo(16)
    }
    static GetAbyssDangoObserver()
    {
        var e = UiSceneManager.xwc;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 28, "[AbyssDangoObserver]未初始化")
    }
    static DestroyAbyssDangoObserver()
    {
        UiSceneManager.xwc && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.xwc); UiSceneManager.xwc = void 0)
    }
    static InitLordSkeletalHandle()
    {
        void 0 !== UiSceneManager.oPl ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[VisionSkeletalHandle]重复初始化") : UiSceneManager.oPl = UiSceneManager.fxo(13)
    }
    static HasLordSkeletalHandle()
    {
        return void 0 !== UiSceneManager.oPl
    }
    static GetLordSkeletalHandle()
    {
        var e = UiSceneManager.oPl;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[LordSkeletalHandle]未初始化")
    }
    static DestroyLordSkeletalHandle()
    {
        UiSceneManager.oPl && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.oPl); UiSceneManager.oPl = void 0)
    }
    static InitAdamSmasherSkeletalHandle()
    {
        void 0 !== UiSceneManager.zt0 ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 101, "[AdamSmasherSkeletalHandle]重复初始化") : UiSceneManager.zt0 = UiSceneManager.fxo(25)
    }
    static HasAdamSmasherSkeletalHandle()
    {
        return void 0 !== UiSceneManager.zt0
    }
    static GetAdamSmasherSkeletalHandle()
    {
        var e = UiSceneManager.zt0;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 101, "[AdamSmasherSkeletalHandle]未初始化")
    }
    static DestroyAdamSmasherSkeletalHandle()
    {
        UiSceneManager.zt0 && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.zt0); UiSceneManager.zt0 = void 0)
    }
    static InitDangoActor(e)
    {
        return UiSceneDangoActorManager_1.UiSceneDangoActorManager.CreateUiSceneDangoActor(e)
    }
    static DestroyDangoActor(e)
    {
        UiSceneDangoActorManager_1.UiSceneDangoActorManager.DestroyUiSceneDangoActor(e.GetActorIndex())
    }
    static RayTraceDangoActor(e)
    {
        var a = Global_1.Global.CharacterController;
        if (a)
        {
            var n = (0, puerts_1.$ref)(this.QTc);
            r = (0, puerts_1.$ref)(this.KTc);
            e = (this.AYe.Set(e.X, e.Y), UE.GameplayStatics.DeprojectScreenToWorld(a; this.AYe, n, r));
            if (e)
            {
                var e = (0, puerts_1.$unref)(n);
                n = (0, puerts_1.$unref)(r);
                r = (this.PBa.DeepCopy(a.GetViewTarget().K2_GetActorLocation()), ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraLocation.Subtraction(this.PBa; this.PBa), ModelManager_1.ModelManager.TraceElementModel.CommonStartLocation);
                a = (r.DeepCopy(e), r.Addition(this.PBa, r), ModelManager_1.ModelManager.TraceElementModel.CommonEndLocation);
                e = (a.DeepCopy(e.op_Addition(n.op_Multiply(5e3))), a.Addition(this.PBa, a), ModelManager_1.ModelManager.TraceElementModel.GetLineTrace());
                n = (e.WorldContextObject = GlobalData_1.GlobalData.World, e.ActorsToIgnore.Empty(), TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, r), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, a), TraceElementCommon_1.TraceElementCommon.LineTrace(e, "RayTraceDangoActor"));
                if (n) return (r = e.HitResult.Actors.Get(0)) instanceof TsUiSceneDangoActor_1.default ? r : void 0;
                e.ClearCacheData()
            }
        }
    }
    static async LoadDangoActorList(e, a)
    {
        if (e.length <= 0) return [];
        var n = [];
        const r = new CustomPromise_1.CustomPromise;
        t = [];
        t.length = e.length;
        for (const l of e)
        {
            var i = UiSceneManager.InitDangoActor(l.UiModelUseWay);
            o = (n.push(i), i.Model.CheckGetComponent(1));
            c = i.Model.CheckGetComponent(28);
            o?.SetTransformByTag(l.DangoPointCase), c?.LoadModelByDangoId(l.DangoId, !0, () =>
            {
                t.length--, t.length <= 0 && r.SetResult(void 0)
            }), a?.(i)
        }
        return await r.Promise, n
    }
    static InitGliderSkeletalHandle()
    {
        void 0 !== UiSceneManager.Jkc ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[GliderSkeletalHandle]重复初始化") : UiSceneManager.Jkc = UiSceneManager.fxo(17)
    }
    static HasGliderSkeletalHandle()
    {
        return void 0 !== UiSceneManager.Jkc
    }
    static GetGliderSkeletalHandle()
    {
        var e = UiSceneManager.Jkc;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[GliderSkeletalHandle]未初始化")
    }
    static DestroyGliderSkeletalHandle()
    {
        UiSceneManager.Jkc && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.Jkc); UiSceneManager.Jkc = void 0)
    }
    static InitSpecialItemSummonSkeletalHandle()
    {
        void 0 !== UiSceneManager.qUM ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[SpecialItemSummonSkeletalHandle]重复初始化") : UiSceneManager.qUM = UiSceneManager.fxo(28)
    }
    static HasSpecialItemSummonSkeletalHandle()
    {
        return void 0 !== UiSceneManager.qUM
    }
    static GetSpecialItemSummonSkeletalHandle()
    {
        var e = UiSceneManager.qUM;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[SpecialItemSummonSkeletalHandle]未初始化")
    }
    static DestroySpecialItemSummonSkeletalHandle()
    {
        UiSceneManager.qUM && (SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.qUM); UiSceneManager.qUM = void 0)
    }
    static InitMotorSkeletalHandle(e = 18)
    {
        void 0 !== UiSceneManager.HWm ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[MotorSkeletalHandle]重复初始化") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 44, "InitMotorSkeletalHandle", ["UseWay", e]); UiSceneManager.HWm = UiSceneManager.fxo(e))
    }
    static GetMotorSkeletalHandle()
    {
        var e = UiSceneManager.HWm;
        if (e) return e;
        Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiSceneManager", 44, "[LordSkeletalHandle]未初始化")
    }
    static DestroyMotorSkeletalHandle()
    {
        UiSceneManager.HWm && (Log_1.Log.CheckInfo() && Log_1.Log.Info("UiSceneManager", 44, "DestroyMotorSkeletalHandle"), SkeletalObserverManager_1.SkeletalObserverManager.DestroySkeletalObserver(UiSceneManager.HWm); UiSceneManager.HWm = void 0)
    }
    static AddUiShowRoomShowActor(e, a)
    {
        var n = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("BP_UIShowRoom"), 1);
        n ? (e = (0, puerts_1.$ref)(e), n.AddShowActor(e, a)) : Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 10, "当前场景找不到反射地板蓝图类BP_UIShowRoom")
    }
    static SetUiShowRoomFloorReflection(e)
    {
        var a;
        n = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("BP_UIShowRoom"), 1);
        n ? (a = n.PlanarReflection; n = n.FloorMesh, a && n && (e ? a.ClearHiddenComponents() : a.HideComponent(n))) : Log_1.Log.CheckError() && Log_1.Log.Error("UiSceneManager", 110, "当前场景找不到反射地板蓝图类BP_UIShowRoom")
    }
    static async LoadScene(e, a)
    {
        UE.KuroRenderingRuntimeBPPluginBPLibrary.SetDisableEffectPostProcessVolume(GlobalData_1.GlobalData.World, !0, 10), RenderUtil_1.RenderUtil.BeginPSOSyncMode(), await ControllerHolder_1.ControllerHolder.WorldController.StartWorldOriginInUiMode();
        const n = new CustomPromise_1.CustomPromise;
        UiSceneManager.OpenUiScene(e, () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 44, "3D UI场景加载成功！");
            this.Ixo(), a();
            n.SetResult(void 0)
        }) || (a(); n.SetResult(void 0)), await n.Promise, UiSceneManager.exg(), UiSceneUtils_1.UiSceneUtils.SetSceneFloorReflection(!0, !0), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetDisableEffectPostProcessVolume(GlobalData_1.GlobalData.World, !0, 10);
        UiSceneManager.mmS = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.EnableKuroTranslucentPrePassStencilFixed"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.EnableKuroTranslucentPrePassStencilFixed 1"), Info_1.Info.IsMacPlatform() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.AllowHardwareOcclusion 0"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UiSceneLastStepInLoadScene)
    }
    static async ExitScene()
    {
        await ControllerHolder_1.ControllerHolder.WorldController.EndWorldOriginInUiMode(), RenderModuleController_1.RenderModuleController.ResetKuroUiSceneLoadOffset(), UiSceneManager.txg(), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Shadow.ForceUpdateCSMOnce 1"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.EnableKuroTranslucentPrePassStencilFixed " + UiSceneManager.mmS), UiSceneUtils_1.UiSceneUtils.SetSceneFloorReflection(!1, !1), UE.KuroRenderingRuntimeBPPluginBPLibrary.SetDisableEffectPostProcessVolume(GlobalData_1.GlobalData.World, !1, 10), RenderUtil_1.RenderUtil.EndPSOSyncMode(), UiSceneManager.CloseUiScene(), Info_1.Info.IsMacPlatform() && UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.AllowHardwareOcclusion 1"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.UiSceneLastStepInExitScene)
    }
    static exg()
    {
        this.jwg = UE.KismetSystemLibrary.GetConsoleVariableIntValue("r.Kuro.HideLandscape"), UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.HideLandscape 0")
    }
    static txg()
    {
        UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.Kuro.HideLandscape " + this.jwg)
    }
    static Ixo()
    {
        GlobalData_1.GlobalData.World && (ControllerHolder_1.ControllerHolder.CameraController.ExitCameraMode(2, 0, 2, 0), ControllerHolder_1.ControllerHolder.CameraController.EnterCameraMode(2, 0, 2, 0))
    }
    static SetUiStartSequenceFrame(e)
    {
        0 === this.Txo && (this.Txo = e)
    }
    static SetUiEndSequenceFrame(e)
    {
        0 === this.Lxo && (this.Lxo = e)
    }
    static ClearUiSequenceFrame()
    {
        this.Txo = 0;
        this.Lxo = 0
    }
    static GetUiStartSequenceFrame()
    {
        return this.Txo
    }
    static GetUiEndSequenceFrame()
    {
        return this.Lxo
    }
    static HideObserver(e, a)
    {
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.SetVisible(e, !1)) && UiModelUtil_1.UiModelUtil.PlayEffectOnRoot(e, a)
    }
    static HideObserverWithCallback(e, a, n)
    {
        var r;
        e && (r = e.Model, UiModelUtil_1.UiModelUtil.SetVisible(r, !1)) && UiModelUtil_1.UiModelUtil.PlayEffectOnRootWithCallback(r, a, () =>
        {
            n(e)
        })
    }
    static GetActorByTag(e)
    {
        return UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(e), 1)
    }
    static Clear()
    {
        SkeletalObserverManager_1.SkeletalObserverManager.ClearAllSkeletalObserver(), UiSceneRoleActorManager_1.UiSceneRoleActorManager.ClearAllUiSceneRoleActor(), UiSceneDangoActorManager_1.UiSceneDangoActorManager.ClearAllUiSceneDangoActor(), DangoAbyssActorManager_1.DangoAbyssActorManager.ClearAllDangoSkeletalObserverHandle(), UiSceneManager.DestroyGachaItemObserver(), UiSceneManager.DestroyHandBookObserver(), UiSceneManager.DestroyHandBookVision(), UiSceneManager.DestroyPhantomObserver(), UiSceneManager.DestroyAllRoleSystemRoleActor(), UiSceneManager.XpC(), UiSceneManager.DestroyAllWeaponObserver(), UiSceneManager.DestroyAllWeaponScabbardObserver(), UiSceneManager.DestroyHuluObserver()
    }
}(exports.UiSceneManager = UiSceneManager).gAS = new Set(["Instance_ChouKa_01", "UL_UIMap_ChallengeUI", "UL_UIMap_Bosslevel", "UL_UIMap_DaoGuanUI", "UL_UIMap_HologramUI"]);
UiSceneManager.fAS = void 0;
UiSceneManager.CurUiSceneId = "";
UiSceneManager.CurUiScenePathSet = new Set;
UiSceneManager.GlobalGiMainScene = "";
UiSceneManager.LoadSuccessFunction = void 0;
UiSceneManager.SwitchUiSceneFunction = void 0;
UiSceneManager.fWi = () =>
{
    UiSceneManager.TNv()
};
UiSceneManager.pxo = new Stack_1.Stack;
UiSceneManager.vxo = new Stack_1.Stack;
UiSceneManager.Mxo = void 0;
UiSceneManager.VBd = void 0;
UiSceneManager.Exo = void 0;
UiSceneManager.Sxo = new Stack_1.Stack;
UiSceneManager.SelectFormationPosition = -1;
UiSceneManager.QpC = [];
UiSceneManager.MKt = void 0;
UiSceneManager.deh = void 0;
UiSceneManager.Hil = [];
UiSceneManager.yxo = void 0;
UiSceneManager.tHi = void 0;
UiSceneManager.xwc = void 0;
UiSceneManager.oPl = void 0;
UiSceneManager.zt0 = void 0;
UiSceneManager.QTc = new UE.Vector;
UiSceneManager.KTc = new UE.Vector;
UiSceneManager.PBa = Vector_1.Vector.Create();
UiSceneManager.AYe = new UE.Vector2D;
UiSceneManager.Jkc = void 0;
UiSceneManager.qUM = void 0;
UiSceneManager.HWm = void 0;
UiSceneManager.mmS = 0;
UiSceneManager.jwg = 0;
UiSceneManager.Txo = 0;
UiSceneManager.Lxo = 0;
//# sourceMappingURL=UiSceneManager.js.map
