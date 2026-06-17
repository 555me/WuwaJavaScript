"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ShipTogetherModel = void 0;
const CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Net_1 = require("../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LUCY_ROLE_ID = 1511,
    REBECCA_ROLE_ID = 1308;
class ShipTogetherModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.RiderSharingState = !1, this.CurrentSelectTogetherRoleId = 0, this
            .RiderSharingRoleId = 0, this.XBl = (e, t, i) => {
                this.HGp(e, t, i)
            }, this.YBl = (e, t) => {
                this.jGp(e, t)
            }, this.$Gp = e => {
                this.RiderSharingRoleId = e, this.Udp(), this.$bl()
            }, this.WGp = () => {
                this.RiderSharingRoleId = 0, this.Ddp(), this.zbl()
            }, this.zBl = e => {
                this.RiderSharingState = !0, this.MY1(e)
            }, this.JBl = e => {
                this.EY1(e), this.RiderSharingState = !1, this.RiderSharingRoleId = 0
            }, this.fsf = e => {
                var t = e.SDs;
                e.Uof === Protocol_1.Aki.Protocol.Bof.Proto_ShareRideMode_MovieMotor && this
                    .OnMovieRideSharingModeChangeForMotorcycle(t)
            }, this.IY1 = e => {
                var t = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
                    ?.GetComponent(221);
                this.Dnu(e), e ? t?.AddTag(-844934933) : t?.RemoveTag(-844934933)
            }, this.Bnu = () => {
                var e = Protocol_1.Aki.Protocol.xZ1.create();
                Net_1.Net.Call(24881, e, () => {})
            }, this.IsInMovieRideSharingMode = !1, this.R0f = !1, this.xMf = void 0, this.dZf = 0, this.mZf = 0,
            this.$Yf = void 0, this.vsf = .5, this.MotorSharingRideBlackScreenLoad = .5, this
            .MotorSharingRideBlackScreenQuit = .5, this.MotorSharingMovieCameraConfig = "", this
            .CheckCanOpenMotorcycleTogetherView = (e, t) => !!this.IsInMovieRideSharingMode, this
            .RequestMovieRideSharingModeChangeForMotorcycle = async (e, t) => {
                const i = this.$Yf;
                this.$Yf = (async () => {
                    await i, this.PreMovieRideSharingModeChangeForMotorcycle(e, t), await this
                        .xMf?.Promise
                })(), await this.$Yf
            }, this.sLp = e => {
                var t = (Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
                    ?.GetComponent(221);
                this.Dnu(e), e ? (t?.AddTag(85955131), t?.RemoveTag(-364969802)) : (t?.RemoveTag(85955131),
                    t?.AddTag(-364969802))
            }, this.KGp = !1
    }
    OnInit() {
        return this.SHo(), this.ieg(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnChangeRideSharingPassengerResponse, this.XBl), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnRemoveRideSharingPassengerResponse, this.YBl), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnChangeRideSharingPassengerNotify, this.$Gp), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRemoveRideSharingPassengerNotify, this.WGp),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicleRideSharing, this.zBl),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicleRideSharing, this.JBl),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnSpecialVehicleShareNotify, this.fsf), !0
    }
    OnClear() {
        return this.oeg(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnChangeRideSharingPassengerResponse, this.XBl), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnRemoveRideSharingPassengerResponse, this.YBl), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnChangeRideSharingPassengerNotify, this.$Gp), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRemoveRideSharingPassengerNotify, this.WGp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicleRideSharing, this.zBl),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicleRideSharing, this.JBl),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnSpecialVehicleShareNotify, this.fsf), !0
    }
    SHo() {
        this.vsf = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorSharingRideRequestDelay") ?? .5,
            this.MotorSharingRideBlackScreenLoad = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorSharingRideBlackScreenLoad") ?? .5, this.MotorSharingRideBlackScreenQuit =
            CommonParamById_1.configCommonParamById.GetFloatConfig("MotorSharingRideBlackScreenQuit") ?? .5,
            this.MotorSharingMovieCameraConfig = CommonParamById_1.configCommonParamById.GetStringConfig(
                "MotorSharingRideCamera") ?? "SharingRideCamera"
    }
    ieg() {
        UiManager_1.UiManager.AddOpenViewCheckFunction("MotorcycleTogetherView", this
            .CheckCanOpenMotorcycleTogetherView, "ShipTogetherModel.CheckCanOpenMotorcycleTogetherView")
    }
    oeg() {
        UiManager_1.UiManager.RemoveOpenViewCheckFunction("MotorcycleTogetherView", this
            .CheckCanOpenMotorcycleTogetherView)
    }
    MY1(e) {
        switch (e?.VehicleType) {
            case "Gongduola":
                this.TY1(e);
                break;
            case "CoBathingEmptyVehicle":
                this.bY1(e);
                break;
            case "Motorcycle":
                this.Msf(e);
                break;
            case "CyberpunkShareEmptyVehicle":
                this.aLp(e)
        }
    }
    EY1(e) {
        switch (e?.VehicleType) {
            case "Gongduola":
                this.RY1(e);
                break;
            case "CoBathingEmptyVehicle":
                this.LY1(e);
                break;
            case "Motorcycle":
                this.Esf(e);
                break;
            case "CyberpunkShareEmptyVehicle":
                this.hLp(e)
        }
    }
    TY1(e) {
        var t = e?.PassengerEntity;
        (t?.GetComponent(221))
        ?.AddTag(-1296410005), ((e?.VehicleEntity)
                ?.GetComponent(258))
            ?.AddTagForPassenger(t, 1, 1937468570)
    }
    RY1(e) {
        var t = e?.PassengerEntity;
        (t?.GetComponent(221))
        ?.RemoveTag(-1296410005), ((e?.VehicleEntity)
                ?.GetComponent(258))
            ?.RemoveTagForPassenger(t, 1, 1937468570)
    }
    bY1(e) {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView, this.IY1),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnScreenShotDone, this.Bnu)
    }
    LY1(e) {
        ((Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity)
            ?.GetComponent(221))
        ?.RemoveTag(-844934933), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnCoBathSwitchFirstPlayerView, this.IY1), EventSystem_1.EventSystem.Remove(EventDefine_1
            .EEventName.OnScreenShotDone, this.Bnu), ModelManager_1.ModelManager.ShowerModel.ExitAndClear()
    }
    Dnu(e) {
        var t = Protocol_1.Aki.Protocol.AZ1.create();
        t.BZ1 = e ? Protocol_1.Aki.Protocol.kZ1.j4n : Protocol_1.Aki.Protocol.kZ1.Proto_Third, Net_1.Net.Call(
            19543, t, () => {})
    }
    CanEnterMotorcycleMovieRideSharingMode(e) {
        return !ModelManager_1.ModelManager.GameModeModel.IsMulti || (e && ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("MotorSharingRide_Tips03"), !1)
    }
    Msf(e) {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeRequest, this
            .RequestMovieRideSharingModeChangeForMotorcycle)
    }
    Esf(e) {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeRequest, this
            .RequestMovieRideSharingModeChangeForMotorcycle)
    }
    async PreMovieRideSharingModeChangeForMotorcycle(e, t) {
        this.IsInMovieRideSharingMode === e ? EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnMovieMotorRideSharingModeChangeResponse, e, !1) : (this.xMf = new CustomPromise_1
            .CustomPromise, this.R0f = t, Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50,
                "摩托共乘：流程开始", ["Active", e], ["blackScreen", t]), this.R0f && (Log_1.Log.CheckInfo() && Log_1
                .Log.Info("Vehicle", 50, "摩托共乘: 等待开启黑幕(开始)"), await ControllerHolder_1.ControllerHolder
                .LevelLoadingController.WaitOpenLoading(22, 3, "MotorRideSharing", this
                    .MotorSharingRideBlackScreenLoad, ModelManager_1.ModelManager.GameModeModel
                    .BlackScreenColor, !1, !1, void 0, !0), await TimerSystem_1.TimerSystem.Wait(this.vsf *
                    MathUtils_1.MathUtils.SecondToMillisecond), Log_1.Log.CheckInfo()) && Log_1.Log.Info(
                "Vehicle", 50, "摩托共乘: 等待开启黑幕(完成)"), this.SendMovieModeRideSharingRequest(e))
    }
    SendMovieModeRideSharingRequest(t) {
        var e = Protocol_1.Aki.Protocol.Pof.create();
        e.SDs = t, e.Uof = Protocol_1.Aki.Protocol.Bof.Proto_ShareRideMode_MovieMotor, Net_1.Net.Call(16047, e,
            e => {
                e?.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder
                    .ErrorCodeController.OpenErrorCodeTipView(e.Q4n, 17899), this
                    .PostMovieRideSharingModeChangeForMotorcycle(t, !1))
            })
    }
    async OnMovieRideSharingModeChangeForMotorcycle(e) {
        this.IsInMovieRideSharingMode = e, this.dZf ? Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50,
                "摩托共乘: 等待编队加载(中断)", ["Handle", this.dZf]) : this.mZf && (this.R0f = !1, Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Vehicle", 50, "摩托共乘: 等待关闭黑幕(中断)", ["Handle", this.mZf]), this.mZf++), await this
            .WaitMotorTeamUpdateComplete() && await this.PostMovieRideSharingModeChangeForMotorcycle(e, !0)
    }
    async PostMovieRideSharingModeChangeForMotorcycle(e, t) {
        return !(this.R0f && !await this.WaitExitBlackScreen() || (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                "Vehicle", 50, "摩托共乘：流程结束", ["Active", e], ["BlackScreen", this.R0f], ["success", t]),
            this.xMf?.SetResult(), this.xMf = void 0, this.R0f = !1, EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnMovieMotorRideSharingModeChangeResponse, e, t), 0))
    }
    async WaitMotorTeamUpdateComplete() {
        var e = ++this.dZf,
            t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "摩托共乘: 等待编队加载(开始)", ["Handle", e]),
                await ModelManager_1.ModelManager.SceneTeamModel.LoadTeamPromise?.Promise, this.dZf === e);
        return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "摩托共乘: 等待编队加载(完成)", ["Handle", e]),
            this.dZf = 0, t
    }
    async WaitExitBlackScreen() {
        var e = ++this.mZf,
            t = (Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "摩托共乘: 等待关闭黑幕(开始)", ["Handle", e]),
                await TimerSystem_1.TimerSystem.Wait(this.MotorSharingRideBlackScreenQuit * MathUtils_1
                    .MathUtils.SecondToMillisecond), await ControllerHolder_1.ControllerHolder
                .LevelLoadingController.WaitCloseLoading(22, "MotorRideSharing"), this.mZf === e);
        return t && Log_1.Log.CheckInfo() && Log_1.Log.Info("Vehicle", 50, "摩托共乘: 等待关闭黑幕(完成)", ["Handle", e]),
            this.mZf = 0, t
    }
    $bl() {
        var e = ModelManager_1.ModelManager.VehicleModel?.RideSharingInfoMap.values()
            .next()
            .value,
            t = e?.RoleId ?? 0,
            i = e?.RoleCreatureId ?? 0;
        if (i && t) switch (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(246)
            ?.VehicleType) {
            case "Gongduola":
                ModelManager_1.ModelManager.GameAudioModel.RegisterDriveAudioEvent(t, i);
                break;
            case "Motorcycle":
                ModelManager_1.ModelManager.GameAudioModel.RegisterMotorDriveAudioEvent(t, i)
        }
    }
    aLp(e) {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView, this.sLp),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnScreenShotDone, this.Bnu)
    }
    hLp(e) {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity,
            i = t?.GetComponent(221);
        t && ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(t, !0, !0, !0,
                "MoonTogether", !1), this.KGp = !1, i?.RemoveTag(85955131), i?.RemoveTag(-364969802),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCoBathSwitchFirstPlayerView, this.sLp),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnScreenShotDone, this.Bnu),
            ModelManager_1.ModelManager.MoonTogetherModel.ExitAndClear(), ModelManager_1.ModelManager
            .MoonTogetherModel.ClearCurInviteRole()
    }
    QGp(e, t, i) {
        e !== LUCY_ROLE_ID && e !== REBECCA_ROLE_ID || Global_1.Global.BaseCharacter?.IsValid() && !this.KGp &&
            (this.KGp = !0, e = Global_1.Global.BaseCharacter.GetEntityNoBlueprint(), ControllerHolder_1
                .ControllerHolder.CreatureController.SetActorVisible(e, !1, !0, !0, "MoonTogether", !1))
    }
    XGp(e, t) {
        e !== LUCY_ROLE_ID && e !== REBECCA_ROLE_ID || Global_1.Global.BaseCharacter?.IsValid() && this.KGp && (
            this.KGp = !1, e = Global_1.Global.BaseCharacter.GetEntityNoBlueprint(), ControllerHolder_1
            .ControllerHolder.CreatureController.SetActorVisible(e, !0, !0, !0, "MoonTogether", !1))
    }
    zbl() {
        switch (Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(246)
            ?.VehicleType) {
            case "Gongduola":
                ModelManager_1.ModelManager.GameAudioModel.RemoveDriveAudioEvent();
                break;
            case "Motorcycle":
                ModelManager_1.ModelManager.GameAudioModel.RemoveMotorDriveAudioEvent()
        }
    }
    Udp() {
        var e = ModelManager_1.ModelManager.VehicleModel?.RideSharingInfoMap.values()
            .next()
            .value,
            t = e?.RoleId ?? 0;
        (e?.RoleCreatureId ?? 0) && t && "Motorcycle" === (e = Global_1.Global.BaseCharacter
                ?.CharacterActorComponent?.Entity.GetComponent(246))
            ?.VehicleType && ((e?.VehicleEntity)
                ?.GetComponent(258))
            ?.AddTag(1532403006)
    }
    Ddp() {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity.GetComponent(246);
        "Motorcycle" === e?.VehicleType && ((e?.VehicleEntity)
                ?.GetComponent(258))
            ?.RemoveTag(1532403006)
    }
    HGp(e, t, i) {
        "CyberpunkShareEmptyVehicle" === ((Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
            ?.GetComponent(246))
        ?.VehicleType && this.QGp(e, t, i)
    }
    jGp(e, t) {
        "CyberpunkShareEmptyVehicle" === ((Global_1.Global.BaseCharacter?.GetEntityNoBlueprint())
            ?.GetComponent(246))
        ?.VehicleType && this.XGp(e, t)
    }
}
exports.ShipTogetherModel = ShipTogetherModel;
//# sourceMappingURL=ShipTogetherModel.js.map
