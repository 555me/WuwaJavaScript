"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleControlHudPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil"),
    MathCommon_1 = require("../../../../../Core/Utils/Math/MathCommon"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    Global_1 = require("../../../../Global"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    BattleVisibleChildView_1 = require("../BattleChildView/BattleVisibleChildView"),
    MotorcycleHudSpeedItem_1 = require("./MotorcycleHudSpeedItem"),
    MotorcyclePercentMachine_1 = require("./MotorcyclePercentMachine"),
    MotorcycleSpeedColorMachine_1 = require("./MotorcycleSpeedColorMachine"),
    TICK_INTERVAL = 100,
    SPEED_COLOR_MPC_PATH = "/Game/Aki/UI/Framework/MPC/UiActivity/Activity30/MotoParkour/GamePlay/MPC_MotoHUD_MainColor.MPC_MotoHUD_MainColor";
class SpeedColorObj {
    constructor() {
        this.ColorMap = new Map, this.ColorMachine = new MotorcycleSpeedColorMachine_1.MotorcycleSpeedColorMachine, this.UpdateFunc = void 0
    }
    Init() {
        var t = this.ColorMap.get(0);
        t && (this.ColorMachine.Init(t), this.UpdateFunc?.(this.ColorMachine.GetColor()))
    }
    Update(t) {
        this.ColorMachine.Update(t) && this.UpdateFunc?.(this.ColorMachine.GetColor())
    }
    Clear() {
        this.UpdateFunc = void 0
    }
}
class MotorcycleControlHudPanel extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.SPe = void 0, this._kf = void 0, this.ukf = void 0, this.CJm = void 0, this.Ggm = void 0, this.yJm = 0, this.vNf = !1, this.JFf = 0, this.ZFf = 0, this.eNf = 300, this.tNf = 0, this.iNf = !1, this.rNf = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.xGf = 0, this.v9f = void 0, this.y9f = [], this.UGf = t => {
            this.SetVisible(1, t)
        }, this.qGf = t => {
            0 === this.xGf && 0 !== t ? (this.SPe?.IsPlayingSequence("BoostOut") && this.SPe?.StopSequenceByKey("BoostOut"), this.SPe?.PlayLevelSequenceByName("BoostIn")) : 0 !== this.xGf && 0 === t && (this.SPe?.IsPlayingSequence("BoostIn") && this.SPe?.StopSequenceByKey("BoostIn"), this.SPe?.PlayLevelSequenceByName("BoostOut")), this.OGf(t)
        }, this.S9f = t => {
            this.v9f && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.v9f, FNameUtil_1.FNameUtil.GetDynamicFName("MainColor"), t), this._kf?.SetMainColor(t), this.ukf?.SetMainColor(t)
        }, this.M9f = t => {
            this.v9f && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.v9f, FNameUtil_1.FNameUtil.GetDynamicFName("ColorA"), t)
        }, this.E9f = t => {
            this.v9f && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.v9f, FNameUtil_1.FNameUtil.GetDynamicFName("ColorB"), t)
        }, this.I9f = t => {
            this._kf?.SetPointerColor(t), this.ukf?.SetPointerColor(t)
        }
    }
    async Init(t, e) {
        await this.CreateByResourceIdAsync(e, t), this.Initialize(), await this.InitializeAsync(), this.oNf(), await this.T9f(), this.b9f(), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && this.ShowBattleVisibleChildView()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this._kf = new MotorcycleHudSpeedItem_1.MotorcycleHudSpeedItem, this._kf.IsLeft = !0, await this._kf.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.ukf = new MotorcycleHudSpeedItem_1.MotorcycleHudSpeedItem, await this.ukf.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())
    }
    OnStart() {
        this.InitChildType(40), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Ore(), this.NJm(!0), this.SetVisible(1, ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.GetHudVisible())
    }
    OnShowBattleChildViewPanel() {}
    OnHideBattleChildViewPanel() {}
    OnBeforeShow() {
        super.OnBeforeShow(), this.NJm(!0)
    }
    OnAfterHide() {
        super.OnAfterHide(), this.CJm = void 0, this.Ggm = void 0
    }
    OnAfterShow() {
        this.GGf(0, !0), this.iNf = !0, this.SPe?.PlayLevelSequenceByName("Start"), this.vNf && (this.vNf = !1, this.SPe?.PlayLevelSequenceByName("FPVOut"))
    }
    async OnBeforeHideAsync() {
        this.iNf = !1;
        var t = [],
            e = new CustomPromise_1.CustomPromise;
        t.push(e), this.SPe?.PlaySequenceAsync("Close", e), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsInFirstPersonMode() ? (this.vNf = !0, e = new CustomPromise_1.CustomPromise, t.push(e), this.SPe?.PlaySequenceAsync("FPVIn", e)) : this.vNf && (this.vNf = !1, e = new CustomPromise_1.CustomPromise, t.push(e), this.SPe?.PlaySequenceAsync("FPVOut", e)), await Promise.all(t)
    }
    OnBeforeDestroy() {
        this.Reset(), this.kre(), this.v9f = void 0;
        for (const t of this.y9f) t.Clear();
        this.y9f.length = 0
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, this.UGf), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.qGf)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, this.UGf), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.qGf)
    }
    NJm(t) {
        if (this.yJm = TICK_INTERVAL, this.CJm?.Valid || this.VJm(), this.Ggm) {
            var e = this.Ggm.VehicleMoveComp?.VehicleMovement;
            if (e) {
                var i = e.WheelDisplayInfosObj?.DisplayInfos;
                let t = 0;
                i && 2 <= i.Num() && (o = e.MotorShapeConfig, t = Math.max(Math.abs(i.Get(0).WheelSpeed * o.FrontWheelShape.Radius), Math.abs(i.Get(1).WheelSpeed * o.BackWheelShape.Radius)), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DebugLog) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "MotorcycleControlHud WheelInfo", ["speed0", i.Get(0).WheelSpeed.toFixed(2)], ["speed1", i.Get(1).WheelSpeed.toFixed(2)], ["radius0", o.FrontWheelShape.Radius.toFixed(2)], ["radius1", o.BackWheelShape.Radius.toFixed(2)]);
                var i = e.MotorAccelConfig.MaxSpeed,
                    o = (this._kf.SetSpeed(t, i), e.MotorAccelConfig.PowerAccel.ToMax),
                    e = e.GetCurrentMotorPower();
                this.ukf.SetSpeed(e, o), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DebugLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "MotorcycleControlHud", ["speed", t], ["mSpeed", i], ["acc", e], ["mAcc", o])
            }
        }
    }
    VJm() {
        var t = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData;
        this.CJm = t.MotorcycleEntityHandle, this.CJm?.Valid ? this.Ggm = this.CJm.Entity.GetComponent(247) : this.Ggm = void 0
    }
    Tick(t) {
        if (this.IsShowOrShowing) {
            this.yJm -= t, this.yJm <= 0 && this.NJm(!1), this._kf.Tick(t), this.ukf.Tick(t), this.iNf && this.GGf(t);
            for (const e of this.y9f) e.Update(t)
        }
    }
    GGf(t, e = !1) {
        var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        i && (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw * MathCommon_1.MathCommon.DegToRad - i.ActorForwardProxy.HeadingAngle(), Math.abs(i) < this.ZFf ? this.nNf(0, e) : this.nNf(1, e), e || this.rNf.Update(t)) && this.GetRootItem().SetAlpha(this.rNf.GetCurPercent())
    }
    nNf(t, e = !1) {
        t === this.JFf && !e || (t = 0 === (this.JFf = t) ? 1 : this.tNf, e ? this.rNf.Init(t, this.eNf) : this.rNf.SetTargetPercent(t))
    }
    oNf() {
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorHudAlphaParams");
        t && (0 < t.length && (this.ZFf = .5 * t[0] * MathCommon_1.MathCommon.DegToRad), 1 < t.length && (this.tNf = t[1]), 2 < t.length) && (this.eNf = t[2] * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    OGf(t) {
        if (this.xGf !== t) {
            this.xGf = t;
            for (const i of this.y9f) {
                var e = i.ColorMap.get(t);
                e && i.ColorMachine.SetTargetColor(e)
            }
        }
    }
    async T9f() {
        const e = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(SPEED_COLOR_MPC_PATH, UE.MaterialParameterCollection, t => {
            this.v9f = t, e.SetResult(!0)
        }), e.Promise
    }
    b9f() {
        var e = ["MotorHudMainColor", "MotorHudColorA", "MotorHudColorB", "MotorHudPointerColor"],
            i = [this.S9f, this.M9f, this.E9f, this.I9f];
        for (let t = 0; t < 4; t++) {
            var o = new SpeedColorObj,
                s = (o.UpdateFunc = i[t], CommonParamById_1.configCommonParamById.GetStringArrayConfig(e[t]));
            if (s)
                for (let t = 0; t < 3; t++) s[t] && o.ColorMap.set(t, s[t]);
            o.Init(), this.y9f.push(o)
        }
    }
}
exports.MotorcycleControlHudPanel = MotorcycleControlHudPanel;
//# sourceMappingURL=MotorcycleControlHudPanel.js.map