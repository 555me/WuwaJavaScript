"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemInspectModel = void 0;
const ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Quat_1 = require("../../../Core/Utils/Math/Quat");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
ItemInspectEffectCenter_1 = require("./Effect/ItemInspectEffectCenter");
GAME_PAD_SENSITIVITY = 20;
class ItemInspectModel extends ModelBase_1.ModelBase
{
    constructor()
    {
        super(...arguments);
        this.c0d = !1;
        this.d0d = 0;
        this.m0d = 0;
        this.f0d = 0;
        this.g0d = "";
        this.C0d = "";
        this.p0d = 0;
        this.v0d = 0;
        this.y0d = 0;
        this.S0d = 0;
        this.hQu = new Map;
        this.lQu = new ItemInspectEffectCenter_1.ItemInspectEffectCenter;
        this.CloseSkipConfirmBox = !1;
        this.OpenRangeDebug = !1;
        this.OriginItemActor = void 0;
        this.DarkStageActor = void 0;
        this.DarkStageMaterial = void 0;
        this.DarkStageBlendTimer = void 0;
        this.CurItemId = 0;
        this.ResettingItem = !1;
        this.OnResetItemRotationFinish = void 0;
        this.FocusRotating = !1;
        this.OnFocusRotationFinish = void 0;
        this.FocusTargetQuat = Quat_1.Quat.Create();
        this.FocusRotationSpeed = 5;
        this.FocusRotationSpeedCurve = void 0;
        this.FocusRotationElapsedTime = 0;
        this.InputDirect = Vector2D_1.Vector2D.Create();
        this.TempRotator = Rotator_1.Rotator.Create();
        this.TempRotator2 = Rotator_1.Rotator.Create();
        this.TargetQuat = Quat_1.Quat.Create();
        this.TempQuat = Quat_1.Quat.Create();
        this.TempVector = Vector_1.Vector.Create();
        this.VisiblePoints = [];
        this.VisiblePointsPool = [];
        this.IsDragging = !1;
        this.IsDragSucceed = !1;
        this.IsDragSnapping = !1;
        this.DragSnapElapsedSecond = 0;
        this.DragSnapStartLocation = Vector_1.Vector.Create();
        this.DragItemActor = void 0;
        this.DragTargetActor = void 0;
        this.DragTargetTagId = 0;
        this.DragCheckDistance = 0;
        this.DragPlaneDepth = 0;
        this.DragStartLocation = Vector_1.Vector.Create();
        this.DragScreenPos = Vector2D_1.Vector2D.Create();
        this.DragTargetScreenPos = Vector2D_1.Vector2D.Create();
        this.DragGamepadInput = Vector2D_1.Vector2D.Create();
        this.OnDragInteractSuccess = void 0;
        this._Qu = !1;
        this.uQu = !1;
        this.cQu = void 0;
        this.dQu = void 0;
        this.mQu = void 0;
        this.NrS = !0;
        this.VrS = !1;
        this.HrS = void 0;
        this.lmd = 0;
        this._md = 0;
        this.FMd = void 0;
        this.Mon = void 0;
        this.lzu = void 0
    }
    OnInit()
    {
        return this.hQu.set(0, "AstrologyItemInspectView");
        this.lQu.Init(), !0
    }
    InitGlobalConfig(t)
    {
        this.d0d = t.输入速度限制;
        this.m0d = t.平滑插值旋转速度;
        this.f0d = t.重置旋转速度;
        this.g0d = t.压暗网格体.ToAssetPathName();
        this.C0d = t.压暗材质.ToAssetPathName();
        this.p0d = t.压暗屏幕深度;
        this.v0d = t.压暗不透明度;
        this.y0d = t.压暗过渡时间;
        this.S0d = t.压暗过渡间隔;
        this.c0d = !0
    }
    IsInitGlobalConfig()
    {
        return this.c0d
    }
    GetInputSeedLimit()
    {
        return this.d0d
    }
    GetRotateInterpSpeed()
    {
        return this.m0d
    }
    GetResetItemRotationSpeed()
    {
        return this.f0d
    }
    GetDarkStageMeshPath()
    {
        return this.g0d
    }
    GetDarkStageMaterialPath()
    {
        return this.C0d
    }
    GetDarkStageScreenDepth()
    {
        return this.p0d
    }
    GetDarkStageAlpha()
    {
        return this.v0d
    }
    GetDarkStageBlendTime()
    {
        return this.y0d
    }
    GetDarkStageBlendInterval()
    {
        return this.S0d
    }
    InitData(t, i, s, e, h, r, o)
    {
        this.dQu = this.hQu.get(t);
        this.lmd = i;
        this._md = i * GAME_PAD_SENSITIVITY;
        this.cQu = s;
        this.mQu = e;
        this.NrS = !0;
        this.VrS = !1;
        this.HrS = void 0;
        this.FMd = h;
        this.Mon = r;
        this.lzu = o
    }
    ClearData()
    {
        this.CurItemId = 0;
        this.InputDirect.Reset();
        this.ResetDragRuntime();
        this.OnDragInteractSuccess = void 0;
        this.lQu.ClearEffects();
        this.VisiblePoints.length = 0;
        this.VisiblePointsPool.length = 0;
        this._Qu = !1;
        this.uQu = !1;
        this.cQu = void 0;
        this.dQu = void 0;
        this.mQu = void 0;
        this.NrS = !0;
        this.VrS = !1;
        this.HrS = void 0;
        this.FMd = void 0;
        this.Mon = void 0;
        this.lmd = 0;
        this._md = 0;
        this.lzu = void 0;
        this.ResettingItem = !1;
        this.OnResetItemRotationFinish = void 0;
        this.FocusRotating = !1;
        this.OnFocusRotationFinish = void 0;
        this.FocusRotationSpeedCurve = void 0;
        this.FocusRotationElapsedTime = 0;
        this.OriginItemActor = void 0;
        this.DarkStageActor?.IsValid() && ActorSystem_1.ActorSystem.Put("ItemInspect Clear"; this.DarkStageActor);
        this.DarkStageActor = void 0;
        this.DarkStageMaterial = void 0;
        this.DarkStageBlendTimer?.Remove();
        this.DarkStageBlendTimer = void 0
    }
    LoadPrefabReady()
    {
        this._Qu = !0
    }
    OpenViewReady()
    {
        this.uQu = !0
    }
    IsInspectReady()
    {
        return this._Qu && this.uQu
    }
    GetViewName()
    {
        return this.dQu
    }
    GetRangeChecker()
    {
        return this.cQu
    }
    GetPointManager()
    {
        return this.mQu
    }
    IsStageLifecycleLocked()
    {
        return this.NrS
    }
    SetStageLifecycleLocked(t)
    {
        this.NrS = t
    }
    IsPendingEnterInitialStage()
    {
        return this.VrS
    }
    RequestEnterInitialStage(t)
    {
        this.VrS = !0;
        this.HrS = t
    }
    ConsumeEnterInitialStageRequest()
    {
        this.VrS = !1;
        var t = this.HrS;
        return this.HrS = void 0, t
    }
    GetEffectCenter()
    {
        return this.lQu
    }
    GetDragSensitivity()
    {
        return this.lmd
    }
    GetGamePadSensitivity()
    {
        return this._md
    }
    GetMaxValidPointCount()
    {
        return this.mQu?.GetMaxValidCount() ?? 0
    }
    GetCheckedValidPointCount()
    {
        return this.mQu?.GetCheckedValidCount() ?? 0
    }
    GetFinishEffect()
    {
        return this.FMd
    }
    GetLineElement()
    {
        return this.Mon
    }
    GetFinishCallback()
    {
        return this.lzu
    }
    ResetDragRuntime()
    {
        this.IsDragging = !1;
        this.IsDragSucceed = !1;
        this.IsDragSnapping = !1;
        this.DragSnapElapsedSecond = 0;
        this.DragSnapStartLocation.Reset();
        this.DragItemActor = void 0;
        this.DragTargetActor = void 0;
        this.DragTargetTagId = 0;
        this.DragCheckDistance = 0;
        this.DragPlaneDepth = 0;
        this.DragScreenPos.Reset();
        this.DragTargetScreenPos.Reset();
        this.DragGamepadInput.Reset()
    }
}
exports.ItemInspectModel = ItemInspectModel;
//# sourceMappingURL=ItemInspectModel.js.map
