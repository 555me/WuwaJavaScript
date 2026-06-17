"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiCameraAnimationManager = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    Stack_1 = require("../../../Core/Container/Stack"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    EntitySystem_1 = require("../../../Core/Entity/EntitySystem"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    CameraUtility_1 = require("../../Camera/CameraUtility"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiCameraPostEffectComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraPostEffectComponent"),
    UiCameraSequenceComponent_1 = require("../UiCamera/UiCameraComponent/UiCameraSequenceComponent"),
    UiCameraDebugTool_1 = require("../UiCamera/UiCameraDebugTool"),
    UiCameraManager_1 = require("../UiCamera/UiCameraManager"),
    UiCameraSpringStructure_1 = require("../UiCamera/UiCameraStructure/UiCameraSpringStructure"),
    UiCameraAnimation_1 = require("./UiCameraAnimation"),
    UiCameraAnimationDefine_1 = require("./UiCameraAnimationDefine"),
    UiCameraAnimationHandle_1 = require("./UiCameraAnimationHandle"),
    UiCameraHandleData_1 = require("./UiCameraContext/UiCameraHandleData"),
    UiCameraMappingData_1 = require("./UiCameraContext/UiCameraMappingData"),
    UiCameraTargetTypeNpc_1 = require("./UiCameraTargetType/UiCameraTargetTypeNpc"),
    UiCameraTargetTypePlayer_1 = require("./UiCameraTargetType/UiCameraTargetTypePlayer"),
    UiCameraTargetTypeSailDock_1 = require("./UiCameraTargetType/UiCameraTargetTypeSailDock"),
    UiCameraTargetTypeUiGlider_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiGlider"),
    UiCameraTargetTypeUiSceneActor_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiSceneActor"),
    UiCameraTargetTypeUiSceneFormationRole_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiSceneFormationRole"),
    UiCameraTargetTypeUiSceneHulu_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiSceneHulu"),
    UiCameraTargetTypeUiSceneInfr_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiSceneInfr"),
    UiCameraTargetTypeUiSceneRole_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiSceneRole"),
    UiCameraTargetTypeUiSceneSkeletal_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiSceneSkeletal"),
    UiCameraTargetTypeUiVisionHandBook_1 = require("./UiCameraTargetType/UiCameraTargetTypeUiVisionHandBook"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder");
class UiCameraAnimationManager {
    static Initialize() {
        this.LoadingViewCameraAnimationLength = CommonParamById_1.configCommonParamById.GetIntConfig(
                "LoadingViewCameraAnimationLength"), this.LoadingViewManualFocusDistance = CommonParamById_1
            .configCommonParamById.GetFloatConfig("LoadingViewManualFocusDistance"), this.LoadingViewAperture =
            CommonParamById_1.configCommonParamById.GetFloatConfig("LoadingViewAperture"), this.nPo(), this.Sxd()
    }
    static Clear() {
        this.ClearDisplay(), this.sPo(), this.Mxd.clear()
    }
    static nPo() {
        for (const i of ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetAllUiCameraMappingConfig()) {
            var a = new UiCameraMappingData_1.UiCameraMappingData(i, !1);
            this.aPo.set(i.ViewName, a)
        }
        for (const t of ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetAllChildUiCameraMappingConfig()) {
            var e = new UiCameraMappingData_1.UiCameraMappingData(t, !0);
            this.aPo.set(t.ViewName, e)
        }
    }
    static Sxd() {
        this.Mxd.set(1, new UiCameraTargetTypePlayer_1.UiCameraTargetTypePlayer), this.Mxd.set(2,
            new UiCameraTargetTypeNpc_1.UiCameraTargetTypeNpc), this.Mxd.set(3,
            new UiCameraTargetTypeUiSceneRole_1.UiCameraTargetTypeUiSceneRole), this.Mxd.set(4,
            new UiCameraTargetTypeUiSceneSkeletal_1.UiCameraTargetTypeUiSceneSkeletal), this.Mxd.set(5,
            new UiCameraTargetTypeUiVisionHandBook_1.UiCameraTargetTypeUiVisionHandBook), this.Mxd.set(6,
            new UiCameraTargetTypeUiGlider_1.UiCameraTargetTypeUiGlider), this.Mxd.set(7,
            new UiCameraTargetTypeSailDock_1.UiCameraTargetTypeSailDock), this.Mxd.set(8,
            new UiCameraTargetTypeUiSceneHulu_1.UiCameraTargetTypeUiSceneHulu), this.Mxd.set(9,
            new UiCameraTargetTypeUiSceneInfr_1.UiCameraTargetTypeUiSceneInfr), this.Mxd.set(10,
            new UiCameraTargetTypeUiSceneActor_1.UiCameraTargetTypeUiSceneActor), this.Mxd.set(11,
            new UiCameraTargetTypeUiSceneFormationRole_1.UiCameraTargetTypeUiSceneFormationRole)
    }
    static SetDynamicDisablePushCamera(a, e) {
        e ? this.SAl.has(a) || this.SAl.add(a) : this.SAl.has(a) && this.SAl.delete(a)
    }
    static GetCameraMappingData(a) {
        if (!this.SAl.has(a)) return this.aPo.get(a)
    }
    static sPo() {
        this.aPo.clear()
    }
    static hPo(a) {
        this.lPo.Push(a)
    }
    static _Po(a) {
        let e = this.lPo.Peek();
        for (var i = a.UniqueId; e && e.UniqueId !== i;) this.lPo.Pop(), e = this.lPo.Peek();
        return this.lPo.Pop(), this.GetLastHandleData()
    }
    static cPo(a) {
        var e = this.mPo(a);
        if (!e) return !1;
        var i = ConfigManager_1.ConfigManager.DynamicTabConfig.GetViewTabList(e.ViewName),
            t = [];
        let r = !1;
        for (const n of this.lPo)
            if (n.UniqueId === a) t.push(n), r = !0;
            else if (r) {
            if (!this.dPo(i, n.ViewName) && e.ViewName !== n.ViewName) break;
            t.push(n)
        }
        for (const o of t) this.lPo.Delete(o);
        return !0
    }
    static dPo(a, e) {
        for (const i of a)
            if (i.ChildViewName === e) return !0;
        return !1
    }
    static mPo(a) {
        for (const e of this.lPo)
            if (e.UniqueId === a) return e
    }
    static GetLastHandleData() {
        return this.lPo.Peek()
    }
    static CPo() {
        var a = new UiCameraAnimationHandle_1.UiCameraAnimationHandle;
        return a.Initialize(), a
    }
    static ActivateCameraHandle(a, e = !0, i = !0) {
        this.CurrentCameraHandle ? this.CurrentCameraHandle.Deactivate() : this.CurrentCameraHandle = this.CPo(),
            this.CurrentCameraHandle.Activate(a, e, i)
    }
    static fPo(e, i = !0, t = !0) {
        this.IsPlayingAnimation() ? this.pPo.WaitCameraAnimationFinished()
            .then(a => {
                0 === a.FinishType && this.ActivateCameraHandle(e, i, t)
            }, () => {}) : this.ActivateCameraHandle(e, i, t)
    }
    static PushCameraHandleByOpenView(e, i, t = !0) {
        if (UiCameraAnimationManager.CanPushCameraHandle(e)) {
            var r = UiCameraAnimationManager.GetLastHandleData();
            if (!r || r.ViewName !== e && r.UniqueId !== i) {
                if (i) {
                    var n = this.mPo(i);
                    if (n) return void(Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58,
                        "此界面已经入栈,直接返回", ["PushHandleData", n.ToString()]))
                }
                n = UiCameraHandleData_1.UiCameraHandleData.NewByView(e, i);
                let a = void 0;
                var o = r?.ViewName;
                o && (a = this.GetBlendName(o, e)), this.PushCameraHandle(n, t, !0, a, !0)
            } else Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "此界面已经在栈顶", ["PushHandleData", r
                ?.ToString()
            ], ["viewId", i])
        }
    }
    static PushCameraHandleByHandleName(a, e = !0, i = !0, t = UiCameraAnimationDefine_1.DEFAULT_BLEND_NAME, r = !1, n =
        void 0, o) {
        var s;
        if (!StringUtils_1.StringUtils.IsBlank(a)) return o = UiCameraHandleData_1.UiCameraHandleData
            .NewByHandleName(a, o), (s = this.GetLastHandleData()) ? (s = s.ViewName, Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("CameraAnimation", 58, "手动播放镜头动画，将镜头数据的ViewName设置为栈顶的数据", ["HandleName", a], [
                    "ViewName", s
                ]), o.ViewName = s) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("CameraAnimation", 58,
                "手动播放镜头动画时，当前没有播放任何Ui镜头状态", ["HandleName", a]), this.PushCameraHandle(o, e, i, t, r, n), o;
        Log_1.Log.CheckError() && Log_1.Log.Error("CameraAnimation", 58, "镜头动画的HandleName为空，镜头动画异常")
    }
    static PushCameraHandle(a, e = !0, i = !0, t, r = !1, n = void 0) {
        var o = UiCameraAnimationManager.GetLastHandleData();
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "镜头状态数据------入栈", ["PushHandleData", a
            .ToString()
        ], ["LastTopHandleData", o?.ToString()]), r && this.vPo(a) ? Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "CameraAnimation", 58, "镜头状态数据------新的镜头状态和旧的镜头状态一致，不会再次播放推入镜头状态表现", ["CurrentHandleData", this
                .CurrentCameraHandle?.GetHandleData()
                .ToString()
            ], ["NewHandleData", a.ToString()]) : (this.hPo(a), this.StopUiCameraAnimation(), this.MPo(a, o, e,
            i, t, n))
    }
    static PopCameraHandleByCloseView(a, e, i, t = !0) {
        var r;
        UiCameraAnimationManager.CanPushCameraHandle(a) && (r = this.mPo(i), t || r && this.lPo.Size <= 1 ? (t =
            this.GetBlendName(a, e), this.PopCameraHandle(r, t)) : (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "CameraAnimation", 58, "仅删除镜头状态，不做任何表现", ["closeViewName", a], ["closeViewId", i]), this
            .cPo(i)))
    }
    static PopCameraHandle(a, e) {
        var i, t;
        a ? (i = this.GetLastHandleData(), t = this._Po(a), Log_1.Log.CheckInfo() && Log_1.Log.Info(
            "CameraAnimation", 58, "镜头状态数据------出栈", ["popHandleData", a.ToString()], ["TopHandleData", t
                ?.ToString()
            ], ["blendName", e]), this.n__(t), this.StopUiCameraAnimation(), this.MPo(t, i, void 0 !== e, !
            0, e)) : this.ClearDisplay()
    }
    static n__(a) {
        var e, i;
        a && (e = a.ViewName, StringUtils_1.StringUtils.IsEmpty(e) || (i = (e = UiCameraAnimationManager
                .GetCameraMappingData(e))
            ?.GetUiCameraMappingConfig(), e && 0 !== i?.BodyTargetType && (e.GetTargetBodyKey() && (a
                .HandleName = e.GetSourceHandleName()), a.Refresh())))
    }
    static vPo(a) {
        var e;
        return !!this.CurrentCameraHandle && !(!(e = this.lPo.Peek()) || !this.UiCamera?.GetIsEntered() || !e
            .IsEqual(a) || (this.CurrentCameraHandle.SetHandleData(a), 0))
    }
    static MPo(a, e, i = !0, t = !0, r, n = void 0) {
        var o;
        return this.UiCamera = UiCameraManager_1.UiCameraManager.Get(), this.UiCameraPostEffectComponent = this
            .UiCamera.GetUiCameraComponent(UiCameraPostEffectComponent_1.UiCameraPostEffectComponent), this
            .UiCameraSequenceComponent = this.UiCamera.GetUiCameraComponent(UiCameraSequenceComponent_1
                .UiCameraSequenceComponent), this.EPo && (this.EPo.StopSequence(), this.EPo = void 0, this.UiCamera
                .Exit()), a ? (a.Refresh(), this.SPo(a), StringUtils_1.StringUtils.IsEmpty(r) ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "镜头状态数据------入栈是BlendName为空，直接激活镜头状态", [
                    "PushHandleData", a.ToString()
                ], ["blendName", r]), this.fPo(a, i, t), 3) : e ? i ? !(o = ConfigManager_1.ConfigManager
                .UiCameraAnimationConfig.GetUiCameraAnimationBlendData(r)) || o.Time <= 0 ? (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "没有混合配置或播放界面摄像机动画时间<=0，直接激活镜头", [
                    "blendName", r
                ]), this.ActivateCameraHandle(a, !1, !1), 3) : (UiCameraAnimationManager
                .AsyncPlayCameraAnimation(e, a, r)
                .then(a => {
                    this.j3t(a, n)
                }, () => {}), 1) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58,
                "镜头状态数据------不需要播放镜头动画，直接激活镜头状态", ["LastHandleData", e.ToString()], ["PushHandleData", a
                    .ToString()
                ]), this.ActivateCameraHandle(a, !1, !1), 3) : (this.fPo(a, i, t), 3)) : ((o = this
                    .GetCurrentCameraHandle()) ? (this.EPo = o)
                .Revert(!0, () => {
                    this.ClearDisplay()
                }) : this.ClearDisplay(), 2)
    }
    static SPo(a) {
        this.UiCameraSpringStructure?.IsValid() || a.IsEmptyState || (this.UiCameraSpringStructure = this.UiCamera
            .PushStructure(UiCameraSpringStructure_1.UiCameraSpringStructure))
    }
    static j3t(a, e = void 0) {
        var i = a.FromHandleData,
            t = a.ToHandleData;
        0 === a.FinishType ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "镜头状态数据------入栈动画结束", [
                "LastHandleData", i.ToString()
            ], ["PushHandleData", t.ToString()], ["FinishType", a.FinishType]), this.ActivateCameraHandle(t, !1,
                !1)) : Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "镜头状态数据------入栈动画被停止", [
                "LastHandleData", i.ToString()
            ], ["PushHandleData", t.ToString()], ["FinishType", a.FinishType]), e && e(a), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.OnPlayCameraAnimationFinish, a)
    }
    static CanPushCameraHandle(a) {
        a = this.GetCameraMappingData(a);
        return !!a && a.CanPushCameraHandle()
    }
    static ReactivateCameraHandle(a = !1, e = !1) {
        var i, t;
        this.CurrentCameraHandle && !this.CurrentCameraHandle.GetIsPendingRevert() && (i = this.CurrentCameraHandle
            .GetHandleData()) && (t = i.ViewName, StringUtils_1.StringUtils.IsEmpty(t) || (t =
                UiCameraAnimationManager.GetCameraMappingData(t)) && (t.GetTargetBodyKey() && (i.HandleName = t
                .GetSourceHandleName()), i.Refresh()), Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "CameraAnimation", 58, "重新激活镜头状态", ["handleData", i.ToString()]), this.CurrentCameraHandle
            .Activate(i, a, e))
    }
    static DeactivateCurrentCameraHandle() {
        this.CurrentCameraHandle && this.CurrentCameraHandle.Deactivate()
    }
    static GetCurrentCameraHandle() {
        return this.CurrentCameraHandle
    }
    static GetBlendName(a, e) {
        a = this.GetCameraMappingData(a);
        if (a) return a.GetToBlendName(e)
    }
    static IsPlayingAnimation() {
        return !!this.pPo && this.pPo.IsPlaying()
    }
    static IsPlayingBlendInSequence() {
        return !!this.CurrentCameraHandle && this.CurrentCameraHandle.GetIsPlayingBlendInSequence()
    }
    static ClearDisplay() {
        this.StopUiCameraAnimation(), this.yPo(), UiCameraManager_1.UiCameraManager.Destroy();
        for (const a of this.lPo) a.Reset();
        this.lPo.Clear(), this.CurrentCameraHandle?.Reset(), this.UiCamera = void 0, this.UiCameraSpringStructure =
            void 0, this.UiCameraPostEffectComponent = void 0, this.CurrentCameraHandle = void 0, this.EPo = void 0,
            this.IPo.clear(), this.TPo.clear()
    }
    static GenerateHandleDataUniqueId() {
        return this.LPo++
    }
    static async AsyncPlayCameraAnimation(a, e, i) {
        return this.pPo ? this.pPo.StopUiCameraAnimation() : this.pPo = new UiCameraAnimation_1.UiCameraAnimation,
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPlayCameraAnimationStart, a, e, i), this.pPo
            .AsyncPlayUiCameraAnimation(a, e, i)
    }
    static PlayCameraAnimationFromCurrent(a, e) {
        var i = this.GetLastHandleData();
        return this.PushCameraHandleByHandleName(a, !0, !0, e), i
    }
    static PlayBackCurrent(a = UiCameraAnimationDefine_1.DEFAULT_BLEND_NAME) {
        const e = this.CurrentCameraHandle?.GetHandleData();
        var i;
        e && (!(i = ConfigManager_1.ConfigManager.UiCameraAnimationConfig.GetUiCameraAnimationBlendData(a)) || i
            .Time <= 0 ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58,
                "没有混合配置或播放界面摄像机动画时间<=0，直接激活镜头", ["blendName", a]), this.ActivateCameraHandle(e, !1, !1)) : this
            .AsyncPlayCameraAnimation(e, e, a)
            .then(a => {
                0 === a.FinishType && this.ActivateCameraHandle(e)
            }, () => {}))
    }
    static StopUiCameraAnimation() {
        this.pPo && (this.pPo.StopUiCameraAnimation(), this.pPo = void 0)
    }
    static Tick(a) {
        a *= Time_1.Time.InverseSelfCenteredTimeDilation ?? 1;
        this.pPo && this.pPo.Tick(a), this.CurrentCameraHandle && this.CurrentCameraHandle.Tick(a)
    }
    static BroadUiCameraSequenceEvent(a) {
        UiCameraManager_1.UiCameraManager.Get()
            .GetUiCameraComponent(UiCameraSequenceComponent_1.UiCameraSequenceComponent)
            .ExecuteUiCameraSequenceEvent(a), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                .OnExecuteUiCameraSequenceEvent, a)
    }
    static IsActivate() {
        return 0 < this.lPo.Size
    }
    static GetHandleDataStack() {
        return this.lPo
    }
    static GetTargetActor(a, e) {
        a = this.Mxd.get(a);
        if (a) return a.GetTargetActor(e)
    }
    static GetTargetBodyKey(a) {
        a = this.Mxd.get(a);
        if (a) return a.GetTargetBodyKey()
    }
    static GetTargetActorSkeletalMesh(a, e) {
        a = this.Mxd.get(a);
        if (a) return a.GetTargetSkeletalMesh(e)
    }
    static yPo() {
        this.EnablePlayerActor(), this.EnableCustomCreatureActor(), Global_1.Global.BaseCharacter?.SetDitherEffect(
            1, 2)
    }
    static DisablePlayerActor() {
        var a, e, i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        i?.Valid ? (i = i.Entity)
            ?.Valid ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "Ui镜头隐藏玩家Actor"), (a = i
                .GetComponent(1)) && (e = i.Id, this.IPo.has(e) ? Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "CameraAnimation", 58, "已经隐藏过对应的玩家Actor", ["entityId", e], ["PlayerActorDisableHandleIdMap",
                    this.IPo
                ]) : (e = a.DisableActor("Ui镜头Sequence中隐藏角色"), this.IPo.set(i.Id, e)))) : Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("CameraAnimation", 58, "Ui镜头隐藏玩家Actor-失败，因为找不到当前玩家Entity") : Log_1.Log.CheckInfo() &&
            Log_1.Log.Info("CameraAnimation", 58, "Ui镜头隐藏玩家Actor-失败，因为找不到当前玩家EntityHandle")
    }
    static IsDisablePlayer() {
        return this.IsActivate() && 0 < this.IPo.size
    }
    static EnablePlayerActor() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58, "Ui镜头在清理表现时显示玩家Actor", ["DisableHandleId",
            this.IPo
        ]);
        for (var [a, e] of this.IPo) {
            var i = EntitySystem_1.EntitySystem.Get(a);
            if (!i?.Valid) return void(Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58,
                "Ui镜头在清理表现时显示玩家Actor-失败，因为找不到当前玩家Entity", ["EntityId", a]));
            i = i.GetComponent(1);
            i ? i.EnableActor(e) : Log_1.Log.CheckInfo() && Log_1.Log.Info("CameraAnimation", 58,
                "Ui镜头在清理表现时显示玩家Actor-失败，因为当前玩家实体找不到BaseActorComponent", ["EntityId", a])
        }
        this.IPo.clear()
    }
    static DisableCustomCreatureActor(e) {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        if (i?.Valid) {
            var t = i.Entity.GetComponent(0);
            if (t) {
                t = t.CustomServerEntityIds;
                if (!(e > t.length || 0 === e)) {
                    var i = i.Entity.Id,
                        r = t[e - 1],
                        r = ModelManager_1.ModelManager.CreatureModel.GetEntity(r);
                    if (r?.Valid) {
                        var n = r.Entity.GetComponent(1);
                        if (n) {
                            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 4, "隐藏伴生物", [
                                "customServerEntityIds", t
                            ], ["customEntity", r.Id]);
                            let a = this.TPo.get(i);
                            a || (a = new Map, this.TPo.set(i, a)), a.has(e) || (t = n.DisableActor(
                                "Ui镜头Sequence中隐藏角色伴生物"), a.set(e, t))
                        }
                    }
                }
            }
        }
    }
    static EnableCustomCreatureActor() {
        for (var [a, e] of this.TPo) {
            a = EntitySystem_1.EntitySystem.Get(a)
                .GetComponent(0);
            if (!a) return;
            var i, t, r = a.CustomServerEntityIds;
            for ([i, t] of e) {
                var n = r[i - 1],
                    n = ModelManager_1.ModelManager.CreatureModel.GetEntity(n);
                if (!n) return;
                var o = n.Entity.GetComponent(1);
                if (!o) return;
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 4, "显示伴生物", ["customServerEntityIds", r], [
                    "customEntity", n.Id
                ]), o.EnableActor(t)
            }
        }
        this.TPo.clear()
    }
    static ResetFightCameraRotation() {
        var a;
        !Global_1.Global.BaseCharacter || (a = ControllerHolder_1.ControllerHolder.CameraController.MainModel
                .FightCamera.LogicComponent)
            .CameraGuideController?.IsLockCameraInput() || (a.SetRotation(CameraUtility_1.CameraUtility
                .GetCameraDefaultFocusUeRotator()), a.ResetFightCameraLogic(!1))
    }
}(exports.UiCameraAnimationManager = UiCameraAnimationManager)
.LPo = 0, UiCameraAnimationManager.aPo = new Map, UiCameraAnimationManager.SAl = new Set, UiCameraAnimationManager.lPo =
    new Stack_1.Stack, UiCameraAnimationManager.CurrentCameraHandle = void 0, UiCameraAnimationManager.pPo = void 0,
    UiCameraAnimationManager.EPo = void 0, UiCameraAnimationManager.LoadingViewCameraAnimationLength = 0,
    UiCameraAnimationManager.LoadingViewManualFocusDistance = 0, UiCameraAnimationManager.LoadingViewAperture = void 0,
    UiCameraAnimationManager.IPo = new Map, UiCameraAnimationManager.TPo = new Map, UiCameraAnimationManager.UiCamera =
    void 0, UiCameraAnimationManager.UiCameraSpringStructure = void 0, UiCameraAnimationManager
    .UiCameraPostEffectComponent = void 0, UiCameraAnimationManager.UiCameraSequenceComponent = void 0,
    UiCameraAnimationManager.UiCameraDebugTool = void 0, UiCameraAnimationManager.Mxd = new Map;
//# sourceMappingURL=UiCameraAnimationManager.js.map
