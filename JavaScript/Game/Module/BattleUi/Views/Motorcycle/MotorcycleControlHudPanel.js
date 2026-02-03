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
    InputEnums_1 = require("../../../../Input/InputEnums"),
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
        super(...arguments), this.SPe = void 0, this.t3f = void 0, this.i3f = void 0, this.rtf = void 0, this.Ggm = void 0, this.stf = 0, this.rHf = !1, this.k9f = 0, this.q9f = 0, this.O9f = 300, this.G9f = 0, this.F9f = !1, this.N9f = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.K6f = 0, this.yZf = void 0, this.SZf = [], this.aSg = void 0, this.hSg = 0, this.lSg = 0, this.Pnr = 0, this._Sg = 0, this.uSg = 0, this.cSg = 0, this.dSg = 0, this.Gue = new UE.Rotator(0, 0, 0), this.Q6f = t => {
            this.SetVisible(1, t)
        }, this.z6f = t => {
            0 === this.K6f && 0 !== t ? (this.SPe?.IsPlayingSequence("BoostOut") && this.SPe?.StopSequenceByKey("BoostOut"), this.SPe?.PlayLevelSequenceByName("BoostIn")) : 0 !== this.K6f && 0 === t && (this.SPe?.IsPlayingSequence("BoostIn") && this.SPe?.StopSequenceByKey("BoostIn"), this.SPe?.PlayLevelSequenceByName("BoostOut")), this.J6f(t)
        }, this.MZf = t => {
            this.yZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.yZf, FNameUtil_1.FNameUtil.GetDynamicFName("MainColor"), t), this.t3f?.SetMainColor(t), this.i3f?.SetMainColor(t)
        }, this.EZf = t => {
            this.yZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.yZf, FNameUtil_1.FNameUtil.GetDynamicFName("ColorA"), t)
        }, this.IZf = t => {
            this.yZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this.yZf, FNameUtil_1.FNameUtil.GetDynamicFName("ColorB"), t)
        }, this.TZf = t => {
            this.t3f?.SetPointerColor(t), this.i3f?.SetPointerColor(t)
        }, this.h4g = t => {
            this.t3f?.SetNumTextColor(t)
        }, this.l4g = t => {
            this.t3f?.SetNumTextStrokeColor(t)
        }, this._4g = t => {
            this.t3f?.SetNumTextGlowColor(t)
        }
    }
    async Init(t, i) {
        await this.CreateByResourceIdAsync(i, t), this.Initialize(), await this.InitializeAsync(), this.V9f(), await this.bZf(), this.RZf(), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving && this.ShowBattleVisibleChildView()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.t3f = new MotorcycleHudSpeedItem_1.MotorcycleHudSpeedItem, this.t3f.IsLeft = !0, await this.t3f.CreateThenShowByActorAsync(this.GetItem(0).GetOwner()), this.i3f = new MotorcycleHudSpeedItem_1.MotorcycleHudSpeedItem, await this.i3f.CreateThenShowByActorAsync(this.GetItem(1).GetOwner())
    }
    OnStart() {
        this.InitChildType(40), this._Sg = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorHudRotateYaw"), this.uSg = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorHudRotateSpeed"), this.cSg = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorHudRotateBackSpeed"), this.dSg = CommonParamById_1.configCommonParamById.GetFloatConfig("MotorHudRotateOutSpeed"), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.aSg = this.GetItem(2), this.Ore(), this.Rtf(!0), this.SetVisible(1, ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.GetHudVisible())
    }
    OnShowBattleChildViewPanel() {}
    OnHideBattleChildViewPanel() {}
    OnBeforeShow() {
        super.OnBeforeShow(), this.Rtf(!0)
    }
    OnAfterHide() {
        super.OnAfterHide(), this.rtf = void 0, this.Ggm = void 0
    }
    OnAfterShow() {
        this.Z6f(0, !0), this.F9f = !0, this.SPe?.PlayLevelSequenceByName("Start")
    }
    async OnBeforeHideAsync() {
        this.F9f = !1;
        var t = [],
            i = new CustomPromise_1.CustomPromise;
        t.push(i), this.SPe?.PlaySequenceAsync("Close", i), await Promise.all(t)
    }
    OnBeforeDestroy() {
        this.Reset(), this.kre(), this.yZf = void 0;
        for (const t of this.SZf) t.Clear();
        this.SZf.length = 0
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, this.Q6f), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.z6f)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, this.Q6f), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this.z6f)
    }
    Rtf(t) {
        if (this.stf = TICK_INTERVAL, this.rtf?.Valid || this.wtf(), this.Ggm) {
            var i = this.Ggm.VehicleMoveComp?.VehicleMovement;
            if (i) {
                var e = i.WheelDisplayInfosObj?.DisplayInfos;
                let t = 0;
                e && 2 <= e.Num() && (o = i.MotorShapeConfig, t = Math.max(Math.abs(e.Get(0).WheelSpeed * o.FrontWheelShape.Radius), Math.abs(e.Get(1).WheelSpeed * o.BackWheelShape.Radius)), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DebugLog) && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "MotorcycleControlHud WheelInfo", ["speed0", e.Get(0).WheelSpeed.toFixed(2)], ["speed1", e.Get(1).WheelSpeed.toFixed(2)], ["radius0", o.FrontWheelShape.Radius.toFixed(2)], ["radius1", o.BackWheelShape.Radius.toFixed(2)]);
                var e = i.MotorAccelConfig.MaxSpeed,
                    o = (this.t3f.SetSpeed(t, e), i.MotorAccelConfig.PowerAccel.ToMax),
                    i = i.GetCurrentMotorPower();
                this.i3f.SetSpeed(i, o), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DebugLog && Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 17, "MotorcycleControlHud", ["speed", t], ["mSpeed", e], ["acc", i], ["mAcc", o])
            }
        }
    }
    wtf() {
        var t = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData;
        this.rtf = t.MotorcycleEntityHandle, this.rtf?.Valid ? this.Ggm = this.rtf.Entity.GetComponent(247) : this.Ggm = void 0
    }
    Tick(t) {
        if (this.IsShowOrShowing) {
            this.stf -= t, this.stf <= 0 && this.Rtf(!1), this.t3f.Tick(t), this.i3f.Tick(t), this.F9f && this.Z6f(t);
            for (const i of this.SZf) i.Update(t);
            this.mSg(t)
        }
    }
    Z6f(t, i = !1) {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        e && (e = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw * MathCommon_1.MathCommon.DegToRad - e.ActorForwardProxy.HeadingAngle(), Math.abs(e) < this.q9f ? this.H9f(0, i) : this.H9f(1, i), i || this.N9f.Update(t)) && this.GetRootItem().SetAlpha(this.N9f.GetCurPercent())
    }
    H9f(t, i = !1) {
        t === this.k9f && !i || (t = 0 === (this.k9f = t) ? 1 : this.G9f, i ? this.N9f.Init(t, this.O9f) : this.N9f.SetTargetPercent(t))
    }
    V9f() {
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorHudAlphaParams");
        t && (0 < t.length && (this.q9f = .5 * t[0] * MathCommon_1.MathCommon.DegToRad), 1 < t.length && (this.G9f = t[1]), 2 < t.length) && (this.O9f = t[2] * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    J6f(t) {
        if (this.K6f !== t) {
            this.K6f = t;
            for (const e of this.SZf) {
                var i = e.ColorMap.get(t);
                i && e.ColorMachine.SetTargetColor(i)
            }
        }
    }
    async bZf() {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(SPEED_COLOR_MPC_PATH, UE.MaterialParameterCollection, t => {
            this.yZf = t, i.SetResult(!0)
        }), i.Promise
    }
    RZf() {
        var i = ["MotorHudMainColor", "MotorHudColorA", "MotorHudColorB", "MotorHudPointerColor", "MotorHudTextColor", "MotorHudTextStrokeColor", "MotorHudTextGlowColor"],
            e = [this.MZf, this.EZf, this.IZf, this.TZf, this.h4g, this.l4g, this._4g];
        for (let t = 0; t < i.length; t++) {
            var o = new SpeedColorObj,
                s = (o.UpdateFunc = e[t], CommonParamById_1.configCommonParamById.GetStringArrayConfig(i[t]));
            if (s)
                for (let t = 0; t < 3; t++) s[t] && o.ColorMap.set(t, s[t]);
            o.Init(), this.SZf.push(o)
        }
    }
    mSg(t) {
        var i = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsInFirstPersonMode();
        this.rHf !== i && ((this.rHf = i) ? this.SPe?.PlaySequencePurely("FPVIn") : this.SPe?.PlaySequencePurely("FPVOut")), i ? 0 === (i = ModelManager_1.ModelManager.InputModel.GetAxisValues().get(InputEnums_1.EInputAxis.MoveRight) ?? 0) ? (this.hSg = 0, this.Pnr = this.cSg) : (this.hSg = 0 < i ? -this._Sg : this._Sg, this.Pnr = this.uSg) : (this.hSg = 0, this.Pnr = this.dSg), this.lSg !== this.hSg && (this.lSg < this.hSg ? (this.lSg += this.Pnr * t, this.lSg = Math.min(this.lSg, this.hSg)) : (this.lSg -= this.Pnr * t, this.lSg = Math.max(this.lSg, this.hSg)), this.Gue.Yaw = this.lSg, this.aSg?.SetUIRelativeRotation(this.Gue))
    }
}
exports.MotorcycleControlHudPanel = MotorcycleControlHudPanel;
//# sourceMappingURL=MotorcycleControlHudPanel.js.map