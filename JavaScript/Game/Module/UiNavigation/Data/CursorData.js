"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.Cursor = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    LguiResourceManager_1 = require("../../../Ui/LguiResourceManager"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    UiNavigationDefine_1 = require("../../UiNavigation/New/UiNavigationDefine"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SPEED = .05,
    ALLOW_MOVE_TICK_LIMIT = 2e3;
class Cursor {
    constructor() {
        this.Bxo = void 0, this.bxo = void 0, this.qxo = void 0, this.Gxo = void 0, this.Nxo = void 0, this.Oxo =
            LguiResourceManager_1.LguiResourceManager.InvalidId, this.kxo = 0, this.Fxo = !1, this.Vxo = !0, this
            .Hxo = !1, this.pX1 = !1, this.IsMoveInstantly = !1, this.mmp = 0, this.gmp = 0, this.jxo = 0, this
            .Wxo = void 0, this.Kxo = !1, this.Qxo = 0
    }
    Xxo() {
        this.Bxo && this.Bxo.IsValid() || this.Oxo === LguiResourceManager_1.LguiResourceManager.InvalidId && (this
            .Oxo = LguiResourceManager_1.LguiResourceManager.LoadPrefabByResourceId("UiItem_Cursor_Prefab",
                UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Pool), i => {
                    this.Oxo = LguiResourceManager_1.LguiResourceManager.InvalidId, LguiUtil_1.LguiUtil
                        .SetActorIsPermanent(i, !0, !0), this.Bxo = i.GetComponentByClass(UE.UIItem
                        .StaticClass()), this.bxo = this.Bxo.UIChildren.Get(0), this.bxo.SetUIActive(!1)
                }, "Ui.CommonUi"))
    }
    RefreshUseItem() {
        var i;
        this.qxo && this.qxo.IsValid() || (this.Xxo(), this.Bxo?.IsValid() && (this.bxo?.IsValid() ? (Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("UiNavigation", 10, "拷贝一份新的光标"), this.qxo = LguiUtil_1
                .LguiUtil.CopyItem(this.bxo, this.Bxo), LguiUtil_1.LguiUtil.SetActorIsPermanent(this.qxo
                    .GetOwner(), !0, !0), this.pX1 = !1, this.vX1(), this.Kxo = this.qxo.IsUIActiveSelf(),
                i = void 0 !== this.Gxo, this.TrySetUseItemUiActive(i), Cursor.kRe.Set(0, 0, 0), Cursor.cie
                .Set(0, 0, 0), i = this.qxo.GetOwner()
                .K2_GetActorRotation(), Cursor.fmp.Set(i.Pitch, i.Yaw, i.Roll)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("UiNavigation", 10, "光标原始节点出现问题")))
    }
    Yxo() {
        var i = this.Gxo.D_K2_GetComponentLocation(),
            t = this.Gxo.D_K2_GetComponentScale();
        Cursor.Jxo.Set(i.X + Cursor.zxo * t.X, 0, i.Z + Cursor.Zxo * t.Y), Cursor.ewo.DeepCopy(Cursor.Jxo), Cursor
            .kRe.DeepCopy(Cursor.Jxo), Cursor.cie.DeepCopy(Cursor.fmp), Cursor.cie.Pitch += Cursor.g11, this.gmp =
            Cursor.g11, this.mmp = 0, this.qxo.GetOwner()
            .D_K2_SetActorLocationAndRotation(Cursor.Jxo.ToUeVector(), Cursor.cie.ToUeRotator(), !1, void 0, !1)
    }
    vX1() {
        this.qxo && (UiManager_1.UiManager.IsViewOpen("VideoView") || UiManager_1.UiManager.IsViewOpen(
                "NetWorkConfirmBoxView") || UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadView") ||
            UiManager_1.UiManager.IsViewOpen("SubPackageDownLoadFreeSpaceTipsView") || UiManager_1.UiManager
            .IsViewOpen("SubPackageDownLoadMobileClearPopView") ? this.pX1 && (this.qxo.SetUIParent(UiLayer_1
                .UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Mask)), this.pX1 = !1) : this.pX1 || (this
                .qxo.SetUIParent(UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)), this
                .pX1 = !0))
    }
    SetFollowItem(i) {
        this.Nxo = i, this.Gxo = i?.RootUIComp, this.kxo = 0, this.jxo = 0, Cursor.C2n = 0, Cursor.g2n = 0, i ? (
                this.Fxo = !0, this.Vxo = i.Cursor.Switch, this.two(), this.TrySetUseItemUiActive(!0), this.iwo()) :
            this.TrySetUseItemUiActive(!1), this.vX1()
    }
    RepeatMove() {
        this.Fxo = !0, this.jxo = 0
    }
    two() {
        var i, t, s, r, e = this.Gxo.GetWidth(),
            h = this.Gxo.GetHeight(),
            o = this.Nxo.GetCursorRotation();
        Cursor.C2n === e && Cursor.g2n === h && Cursor.g11 === o || (i = this.Gxo.GetPivot(), r = this.Nxo
            .GetCursorOffset(), t = this.Nxo.GetBoundOffset(), s = r.X - MathUtils_1.MathUtils.Clamp(i.X, 0, 1),
            r = r.Y - MathUtils_1.MathUtils.Clamp(i.Y, 0, 1), Cursor.zxo = s * e + t.X, Cursor.Zxo = r * h + t
            .Y, Cursor.g11 = o, Cursor.C2n = e, Cursor.g2n = h)
    }
    v6l() {
        this.Kxo && this.qxo.SetAlpha(this.Gxo.GetCalculatedParentAlpha())
    }
    SetIsUseMouse(i) {
        var t;
        this.Hxo !== i && (this.Hxo = i, t = !!this.Gxo && this.Gxo.bIsUIActive, this.TrySetUseItemUiActive(t),
            Log_1.Log.CheckInfo()) && Log_1.Log.Info("UiNavigation", 10, "[InputChange]使用鼠标标记发生变更!", ["使用鼠标",
            i])
    }
    iwo() {
        this.IsMoveInstantly && (this.IsMoveInstantly = !1, this.Yxo(), this.v6l())
    }
    owo() {
        return !(!UiManager_1.UiManager.IsInited || (this.RefreshUseItem(), !this.Bxo) || !this.Gxo?.IsValid() || (
            this.Nxo ? !this.Fxo : (Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10,
                "光标, 找不到导航对象"), 1)))
    }
    rwo(i) {
        var t = this.Gxo.D_K2_GetComponentLocation(),
            s = this.Gxo.D_K2_GetComponentScale(),
            t = (Cursor.Jxo.Set(t.X + Cursor.zxo * s.X, 0, t.Z + Cursor.Zxo * s.Y), Vector_1.Vector.Lerp(Cursor.kRe,
                    Cursor.Jxo, this.kxo, Cursor.ewo), this.kxo += SPEED, Vector_1.Vector.PointsAreSame(Cursor.ewo,
                    Cursor.Jxo) && (Cursor.ewo.DeepCopy(Cursor.Jxo), this.nwo()), Cursor.kRe.DeepCopy(Cursor.ewo),
                this.two(), this.qxo.GetOwner());
        t.D_K2_SetActorLocation(Cursor.ewo.ToUeVector(), !1, void 0, !1), this.Cmp(i, t)
    }
    Cmp(i, t) {
        var s = Cursor.g11,
            r = this.Gxo.GetCalculatedParentAlpha();
        if (0 === this.mmp) {
            if (!(1 < Math.abs(s - this.gmp))) return void this.v6l();
            this.mmp = 2 * UiNavigationDefine_1.CURSOR_ROTATION_TRANSITION_TIME
        }
        this.mmp -= i / TimeUtil_1.TimeUtil.InverseMillisecond;
        var e, i = UiNavigationDefine_1.CURSOR_ROTATION_TRANSITION_TIME;
        this.mmp > i ? (e = (2 * i - this.mmp) / i, this.qxo.SetAlpha(r * (1 - e))) : (1 < Math.abs(s - this.gmp) &&
            (this.gmp = s, Cursor.cie.DeepCopy(Cursor.fmp), Cursor.cie.Pitch += s, t.K2_SetActorRotation(Cursor
                .cie.ToUeRotator(), !1)), 0 < this.mmp ? (e = (i - this.mmp) / i, this.qxo.SetAlpha(r * e)) : (
                this.qxo.SetAlpha(r), this.mmp = 0))
    }
    Tick(i) {
        this.owo() && (this.rwo(i), this.swo(i))
    }
    Clear() {
        LguiResourceManager_1.LguiResourceManager.CancelLoadPrefab(this.Oxo), this.Bxo?.IsValid() && ActorSystem_1
            .ActorSystem.Put("Cursor.Clear1", this.Bxo.GetOwner()), this.qxo?.IsValid() && ActorSystem_1.ActorSystem
            .Put("Cursor.Clear2", this.qxo.GetOwner()), this.awo(), this.Oxo = LguiResourceManager_1
            .LguiResourceManager.InvalidId, this.Qxo = 0, this.Bxo = void 0, this.bxo = void 0, this.qxo = void 0,
            this.Gxo = void 0, this.Nxo = void 0, this.Fxo = !1, this.kxo = 0, this.mmp = 0, this.gmp = 0
    }
    nwo() {
        this.jxo <= 0 && (this.jxo = ALLOW_MOVE_TICK_LIMIT)
    }
    swo(i) {
        this.jxo <= 0 || (this.jxo -= i, this.jxo <= 0 && (this.Fxo = !1))
    }
    TrySetUseItemUiActive(i) {
        this.qxo && this.qxo.IsValid() && (i = i && this.Vxo && !this.Hxo, this.Kxo !== i) && (this.awo(), (this
            .Kxo = i) ? this.hwo() : this.lwo(i))
    }
    lwo(i) {
        this.qxo.SetUIActive(i), Log_1.Log.CheckInfo() && Log_1.Log.Info("UiNavigation", 10,
            "[InputChange]鼠标显隐发生变更!", ["active", this.Kxo])
    }
    hwo() {
        0 === this.Qxo ? this.lwo(!0) : (this.lwo(!1), this.Wxo = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.Wxo = void 0, this.lwo(!0)
        }, this.Qxo), this.Qxo = 0)
    }
    awo() {
        this.Wxo && (TimerSystem_1.GameplayTimerSystem.Remove(this.Wxo), this.Wxo = void 0)
    }
    SetCursorActiveDelayTime(i) {
        this.Qxo = i
    }
    RefreshCursorActive() {
        this.Nxo && (this.Vxo = this.Nxo.Cursor.Switch, this.TrySetUseItemUiActive(!0))
    }
}(exports.Cursor = Cursor)
.kRe = Vector_1.Vector.Create(), Cursor.fmp = Rotator_1.Rotator.Create(), Cursor.cie = Rotator_1.Rotator.Create(),
    Cursor.Jxo = Vector_1.Vector.Create(), Cursor.zxo = 0, Cursor.Zxo = 0, Cursor.g11 = 0, Cursor.ewo = Vector_1.Vector
    .Create(), Cursor.C2n = 0, Cursor.g2n = 0;
//# sourceMappingURL=CursorData.js.map
