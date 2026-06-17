"use strict";
var __decorate = this && this.__decorate || function (t, i, e, s) {
    var o, h = arguments.length,
        n = h < 3 ? i : null === s ? s = Object.getOwnPropertyDescriptor(i, e) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, i, e, s);
    else
        for (var r = t.length - 1; 0 <= r; r--)(o = t[r]) && (n = (h < 3 ? o(n) : 3 < h ? o(i, e, n) : o(i, e)) ||
            n);
    return 3 < h && n && Object.defineProperty(i, e, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GongduolaInputComponent = void 0;
const Info_1 = require("../../../../Core/Common/Info"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    InputEnums_1 = require("../../../Input/InputEnums"),
    PhotographController_1 = require("../../../Module/Photograph/PhotographController"),
    ScrollingTipsController_1 = require("../../../Module/ScrollingTips/ScrollingTipsController"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GravityUtils_1 = require("../../../Utils/GravityUtils"),
    VehicleInputComponent_1 = require("../Common/VehicleInputComponent"),
    SKILL_ID_RIDER_SHARING = 100034;
let GongduolaInputComponent = class GongduolaInputComponent extends VehicleInputComponent_1.VehicleInputComponent {
    constructor() {
        super(...arguments), this.PerformComp = void 0, this.TurningForceInputFactor = 0, this
            .TurnForwardInputMinX = 0, this.TurnBackwardInputMaxX = 0, this.MaxForwardThreshold = 1, this
            .MaxRightThreshold = 1, this.LastInput = Vector_1.Vector.Create(), this.TmpVector1 = Vector_1.Vector
            .Create(), this.TmpVector2 = Vector_1.Vector.Create(), this.TagEventChangeRoll1 = void 0, this
            .TagEventChangeRoll2 = void 0, this.TagEventChangeRoll3 = void 0, this.TagEventSprint = void 0
    }
    UpdateVehicleInputDirectAndFacing() {
        this.UpdateMoveCache(), this.InputAdjusted(this.TmpVector1), this.ActorComp.SetInputDirect(this
            .TmpVector1), this.SetInputFacingFromInputDirect()
    }
    SetInputFacingFromInputDirect(t = !0) {
        this.MoveDirectionCache.X < 0 ? (this.MoveDirectionCache.UnaryNegation(this.TempVector), this
                .TempRotator.DeepCopy(this.ActorComp.ActorRotationProxy), GravityUtils_1.GravityUtils
                .GetQuatFromRotatorAndGravityForActor(this.ActorComp, this.TempRotator, this.TempQuat), this
                .TempQuat.RotateVector(this.TempVector, this.TmpVector1), this.ActorComp.SetInputFacing(this
                    .TmpVector1)) : GravityUtils_1.GravityUtils.GetPlanarSizeSquared2dForActor(this.ActorComp,
                this.ActorComp.InputDirectProxy) > MathUtils_1.MathUtils.SmallNumber ? this.ActorComp
            .SetInputFacing(this.GetWorldMoveDirectionCache()) : t && this.ActorComp.SetInputFacing(this
                .ActorComp.ActorForwardProxy)
    }
    InputAdjusted(i) {
        i.DeepCopy(this.MoveVectorCache);
        var e = Math.abs(this.MoveVectorCache.X),
            t = this.MoveVectorCache.X < 0 ? -1 : 1,
            s = Math.abs(this.MoveVectorCache.Y),
            o = this.MoveVectorCache.Y < 0 ? -1 : 1;
        if (this.TurningForceInputFactor && 0 !== s) {
            var h = this.ActorComp.ActorVelocityProxy.Size(),
                n = Vector_1.Vector.DotProduct(this.ActorComp.ActorVelocityProxy, this.ActorComp
                    .ActorForwardProxy),
                h = !!this.PerformComp?.IsBeingImpacted || h < 1 || 0 <= n,
                n = h ? 1 : this.TurnBackwardInputMaxX,
                r = h ? this.TurnForwardInputMinX : -1;
            let t = h ? 1 : -1;
            i.X < r ? t = -1 : i.X > n && (t = 1), i.X = t * Math.max(e, s * this.TurningForceInputFactor)
        }
        e >= this.MaxForwardThreshold && (i.X = t), s >= this.MaxRightThreshold && (i.Y = o), Info_1.Info
            .IsInGamepad() && i.Y * this.LastInput.Y < 0 && (i.Y = 0), this.LastInput.DeepCopy(i)
    }
    ExecuteSprint(t) {
        this.Entity.GetComponent(264)
            ?.TryEnterSprint()
    }
    ExecuteSkill(t) {
        t = t.IntValue;
        210012 === t ? PhotographController_1.PhotographController.PhotographFastScreenShot() : t ===
            SKILL_ID_RIDER_SHARING && (this.Entity.GetComponent(264)
                ?.CheckIfCanRiderSharing() ? this.Entity.GetComponent(253)
                ?.IsMoving ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "ShipTogetherViewCanNotOpenWhenMoving") : UiManager_1.UiManager.OpenView(
                "ShipTogetherView") : ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
                    "Text_GongDuoLaCarpoolingForbid_Text"))
    }
    AddBlockEvents() {
        super.AddBlockEvents(), this.TagEventSprint = this.AddBlockActionEvent(-1347413397, InputEnums_1
            .EInputAction.闪避), this.TagEventChangeRoll1 = this.AddBlockActionEvent(-1216591977, InputEnums_1
            .EInputAction.切换角色1), this.TagEventChangeRoll2 = this.AddBlockActionEvent(-1199814358,
            InputEnums_1.EInputAction.切换角色2), this.TagEventChangeRoll3 = this.AddBlockActionEvent(-
            1183036739, InputEnums_1.EInputAction.切换角色3)
    }
    RemoveBlockActionEvents() {
        super.RemoveBlockActionEvents(), this.TagEventSprint?.EndTask(), this.TagEventChangeRoll1.EndTask(),
            this.TagEventChangeRoll2.EndTask(), this.TagEventChangeRoll3.EndTask()
    }
    InitPassengerInputForbidTagInfo() {
        super.InitPassengerInputForbidTagInfo(), this.PassengerInputForbidTagArray.push(-1216591977), this
            .PassengerInputForbidTagArray.push(-1199814358), this.PassengerInputForbidTagArray.push(-1183036739)
    }
};
GongduolaInputComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(265)], GongduolaInputComponent),
    exports.GongduolaInputComponent = GongduolaInputComponent;
//# sourceMappingURL=GongduolaInputComponent.js.map
