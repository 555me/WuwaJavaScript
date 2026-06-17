"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PanoramicController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    GameplayTagUtils_1 = require("../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    InputLayerHelper_1 = require("../../NewWorld/Character/Common/Component/Input/InputLayerHelper/InputLayerHelper"),
    PanoramicDefine_1 = require("./PanoramicDefine"),
    PANORMIC_TAG = -826780033;
class PanoramicController extends ControllerBase_1.ControllerBase {
    static Init() {
        var e = super.Init();
        return this.Y6m = ModelManager_1.ModelManager.PanoramicModel, this.vhf = new InputLayerHelper_1
            .InputLayerHelper, this.vhf.Init(10), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnPanoramicActive, this.Ztf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnPanoramicDisable, this.eif), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnEnterVehicle, this.M6l), e
    }
    static Clear() {
        return this.vhf && (this.vhf.Clear(), this.vhf = void 0), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnPanoramicActive, this.Ztf), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnPanoramicDisable, this.eif), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnEnterVehicle, this.M6l), super.Clear()
    }
    static OnTick(e) {
        if (!this.Y6m || this.Y6m?.GetPointNum() <= 0) this.Y6m.SetCurrentPanoramic(void 0);
        else if (this.CheckDisablePanoramic()) {
            var r;
            for ([, r] of this.Y6m.GetPoint() ?? []) this.vIg(r);
            this.Y6m.SetCurrentPanoramic(void 0, !0), this.Y6m.ChangeAllPanoramicType(2), this
            .RemoveInputLayer()
        } else ModelManager_1.ModelManager.PanoramicModel?.IsPanoramic || this.z6m()
    }
    static yWu() {
        this.vhf?.AddInputLayer()
    }
    static RemoveInputLayer() {
        this.vhf?.RemoveInputLayer()
    }
    static z6m() {
        var e = this.Y6m.GetPoint();
        if (e && !(e.size <= 0)) {
            let a = PanoramicDefine_1.PANORAMIC_MAX_ANGLE,
                t = void 0,
                o = -1;
            e.forEach((e, r) => {
                this.vIg(e), e.CheckCondition() && e.Angle < a && (a = e.Angle, t = e, o = t.GetId())
            }), this.Y6m.SetCurrentPanoramic(t), t && this.yWu(), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Panoramic", 45, "[环视]CheckToGetNowPanoramic", ["currentPanoramic", o])
        }
    }
    static vIg(e) {
        var r, a = e.Entity.GetComponent(213);
        a && (r = a.GetInteractController(), a.ForceUpdate(), r) && r.CurrentInteractOption && (a
            .CanInteraction && a.IsPawnInteractive() && e.CheckInCircle() ? (e.ChangeNeedTickCheck(!0), e
                .ChangeSpotHidden(!1)) : (e.ChangeSpotHidden(!0), e.ChangeNeedTickCheck(!1)))
    }
    static InteractPawn() {
        var e, r, a;
        this.CheckDisablePanoramic() || (this.CheckCanEnterCameraGuide() ? (e = this.Y6m
        .GetCurrentPanoramic()) && e.Entity ? e.CheckCondition() ? (r = e.Entity.GetComponent(213)) && (a =
                r.GetInteractController()) && a.CurrentInteractOption && r.PanoramicInteract(a
                .CurrentInteractOption.InstanceId) && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic",
                45, "[环视] InteractPawn成功", ["currentPanoramic", e.GetId()]), e.ChangeSpotHidden(!0)) : Log_1
            .Log.CheckInfo() && Log_1.Log.Info("Panoramic", 45, "[环视] InteractPawn 检查未通过", [
                "currentPanoramic", e.GetId()
            ]) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic", 45,
                "[环视] InteractPawn 现在的Panoramic为空") : Log_1.Log.CheckInfo() && Log_1.Log.Info("Panoramic",
                74, "[环视] InteractPawn 当前无法进入CameraGuide"))
    }
    static wK() {
        return Global_1.Global.BaseCharacter?.CharacterActorComponent.Entity.GetComponent(221)
            ?.HasTag(1996802261) ?? !1
    }
    static Xb() {
        var e;
        return !!ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity?.GetComponent(50)
            ?.IsInAir() || !(!(e = this.I_g()) || !(e = e.GetComponent(269)
                ?.GetMotorSubState()) || 3 !== e && 5 !== e)
    }
    static CheckDisablePanoramic() {
        return this.wK() ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Panoramic", 74,
            "[环视] CheckDisablePanoramic 在战斗中"), !0) : !!this.Xb() && (Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Panoramic", 74, "[环视] CheckDisablePanoramic 空中时禁用环视"), !0)
    }
    static CheckCanEnterCameraGuide() {
        var e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera?.LogicComponent;
        return !!e && e.CameraGuideController.IsCameraGuideAvailable()
    }
    static Vff(e) {
        var r = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity,
            a = r?.Valid && r.Entity?.GetComponent(246)
            ?.IsOnVehicle && "Motorcycle" === r.Entity?.GetComponent(246)
            ?.VehicleType,
            r = a ? r.Entity?.GetComponent(246)
            ?.VehicleEntity : void 0;
        ModelManager_1.ModelManager.PanoramicModel && a && r && (a = r.GetComponent(258), e ? a?.HasTag(
            ModelManager_1.ModelManager.PanoramicModel.PlayMoveMotorTag) || a?.AddTag(ModelManager_1
            .ModelManager.PanoramicModel.PlayMoveMotorTag) : a?.HasTag(ModelManager_1.ModelManager
            .PanoramicModel.PlayMoveMotorTag) && a?.RemoveTag(ModelManager_1.ModelManager.PanoramicModel
            .PlayMoveMotorTag))
    }
    static EnterPanoramic(r, e) {
        ModelManager_1.ModelManager.PanoramicModel && ((ModelManager_1.ModelManager.PanoramicModel.IsPanoramic =
            r) && (void 0 !== e ? ModelManager_1.ModelManager.PanoramicModel.PlayMoveMotorTag =
            GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(e) : (this.I_g()
                ?.GetComponent(268)
                ?.ExternalResetAssistInput("进入环视"), ModelManager_1.ModelManager.PanoramicModel
                .PlayMoveMotorTag = 1325228559)), this.Vff(r));
        e = this.Y6m?.GetPoint();
        e && e.forEach(e => {
            e.ChangeNeedTickCheck(!r), e.ChangeSpotHidden(r)
        })
    }
    static I_g() {
        var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        return e?.Valid && e.Entity?.GetComponent(246)
            ?.IsOnVehicle && "Motorcycle" === e.Entity?.GetComponent(246)
            ?.VehicleType ? e.Entity?.GetComponent(246)
            ?.VehicleEntity : void 0
    }
}
exports.PanoramicController = PanoramicController, (_a = PanoramicController)
    .Y6m = void 0, PanoramicController.vhf = void 0, PanoramicController.Ztf = () => {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(e) && !ControllerHolder_1
            .ControllerHolder.FormationDataController.HasPlayerTag(e, PANORMIC_TAG) && ControllerHolder_1
            .ControllerHolder.FormationDataController.AddPlayerTag(e, PANORMIC_TAG)
    }, PanoramicController.eif = () => {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        ControllerHolder_1.ControllerHolder.FormationDataController.IsPlayerExist(e) && ControllerHolder_1
            .ControllerHolder.FormationDataController.HasPlayerTag(e, PANORMIC_TAG) && ControllerHolder_1
            .ControllerHolder.FormationDataController.RemovePlayerTag(e, PANORMIC_TAG)
    }, PanoramicController.M6l = () => {
        _a.Vff(!1)
    };
//# sourceMappingURL=PanoramicController.js.map
