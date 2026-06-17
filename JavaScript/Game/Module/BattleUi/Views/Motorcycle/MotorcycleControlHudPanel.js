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
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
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
    SPEED_COLOR_MPC_PATH =
    "/Game/Aki/UI/Framework/MPC/UiActivity/Activity30/MotoParkour/GamePlay/MPC_MotoHUD_MainColor.MPC_MotoHUD_MainColor";
class SpeedColorObj {
    constructor() {
        this.ColorMap = new Map, this.ColorMachine = new MotorcycleSpeedColorMachine_1.MotorcycleSpeedColorMachine,
            this.UpdateFunc = void 0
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
        super(...arguments), this.SPe = void 0, this.i3f = void 0, this.r3f = void 0, this.rtf = void 0, this
            .Ggm = void 0, this.stf = 0, this.oHf = !1, this.q9f = 0, this.O9f = 0, this.G9f = 300, this.F9f =
            0, this.N9f = !1, this.V9f = new MotorcyclePercentMachine_1.MotorcyclePercentMachine, this.X6f = 0,
            this.SZf = void 0, this.MZf = [], this.hSg = void 0, this.lSg = 0, this._Sg = 0, this.Pnr = 0, this
            .uSg = 0, this.cSg = 0, this.dSg = 0, this.mSg = 0, this.SbC = 0, this.Gue = new UE.Rotator(0, 0,
            0), this.K6f = t => {
                this.SetVisible(1, t)
            }, this.J6f = t => {
                0 === this.X6f && 0 !== t ? (this.SPe?.IsPlayingSequence("BoostOut") && this.SPe
                        ?.StopSequenceByKey("BoostOut"), this.SPe?.PlayLevelSequenceByName("BoostIn")) : 0 !==
                    this.X6f && 0 === t && (this.SPe?.IsPlayingSequence("BoostIn") && this.SPe
                        ?.StopSequenceByKey("BoostIn"), this.SPe?.PlayLevelSequenceByName("BoostOut")), this
                    .Z6f(t)
            }, this.aNp = !1, this.hNp = (t, i) => {
                5 === t && (this.aNp = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData()
                    ?.SpecialStateMap.get(t) ?? !1)
            }, this.MbC = void 0, this.EbC = !1, this.EZf = t => {
                this.SZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this
                        .SZf, FNameUtil_1.FNameUtil.GetDynamicFName("MainColor"), t), this.i3f?.SetMainColor(t),
                    this.r3f?.SetMainColor(t)
            }, this.IZf = t => {
                this.SZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this
                    .SZf, FNameUtil_1.FNameUtil.GetDynamicFName("ColorA"), t)
            }, this.TZf = t => {
                this.SZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this
                    .SZf, FNameUtil_1.FNameUtil.GetDynamicFName("ColorB"), t)
            }, this.bZf = t => {
                this.i3f?.SetPointerColor(t), this.r3f?.SetPointerColor(t)
            }, this.g5g = t => {
                this.i3f?.SetNumTextColor(t)
            }, this.C5g = t => {
                this.i3f?.SetNumTextStrokeColor(t)
            }, this.p5g = t => {
                this.i3f?.SetNumTextGlowColor(t)
            }, this.arv = t => {
                this.SZf && UE.KismetMaterialLibrary.SetVectorParameterValue(GlobalData_1.GlobalData.World, this
                    .SZf, FNameUtil_1.FNameUtil.GetDynamicFName("DecoColor"), t)
            }
    }
    async Init(t, i) {
        await this.CreateByResourceIdAsync(i, t), this.Initialize(), await this.InitializeAsync(), this.H9f(),
            await this.RZf(), this.LZf(), ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsDriving &&
            this.ShowBattleVisibleChildView()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.i3f = new MotorcycleHudSpeedItem_1.MotorcycleHudSpeedItem, this.i3f.IsLeft = !0, await this.i3f
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.r3f = new MotorcycleHudSpeedItem_1.MotorcycleHudSpeedItem, await this.r3f
            .CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())
    }
    OnStart() {
        this.InitChildType(41), this.uSg = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorHudRotateYaw"), this.cSg = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorHudRotateSpeed"), this.dSg = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorHudRotateBackSpeed"), this.mSg = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorHudRotateOutSpeed"), this.SbC = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "MotorHudSoarPitch"), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem),
            this.hSg = this.GetItem(2), this.Ore(), this.Rtf(!0), this.SetVisible(1, ModelManager_1.ModelManager
                .BattleUiModel.MotorcycleData.GetHudVisible())
    }
    OnShowBattleChildViewPanel() {}
    OnHideBattleChildViewPanel() {}
    OnBeforeShow() {
        super.OnBeforeShow(), this.Rtf(!0)
    }
    OnAfterHide() {
        super.OnAfterHide(), this.rtf = void 0, this.Ggm = void 0, this.IbC()
    }
    OnAfterShow() {
        this.e7f(0, !0), this.N9f = !0, this.SPe?.PlayLevelSequenceByName("Start")
    }
    async OnBeforeHideAsync() {
        this.N9f = !1;
        var t = [],
            i = new CustomPromise_1.CustomPromise;
        t.push(i), this.SPe?.PlaySequenceAsync("Close", i), await Promise.all(t)
    }
    OnBeforeDestroy() {
        this.Reset(), this.kre(), this.IbC(), this.SZf = void 0;
        for (const t of this.MZf) t.Clear();
        this.MZf.length = 0
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, this.K6f),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiMotorcycleHudColorStateChanged, this
                .J6f), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiRoleSpecialStateChanged,
                this.hNp)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiMotorcycleHudVisibleChanged, this
            .K6f), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .BattleUiMotorcycleHudColorStateChanged, this.J6f), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.BattleUiRoleSpecialStateChanged, this.hNp)
    }
    Rtf(t) {
        if (this.stf = TICK_INTERVAL, this.rtf === ModelManager_1.ModelManager.BattleUiModel.MotorcycleData
            .MotorcycleEntityHandle && this.rtf?.Valid || this.wtf(), this.Ggm) {
            var i = this.Ggm.VehicleMoveComp?.VehicleMovement;
            if (i) {
                var e = i.WheelDisplayInfosObj?.DisplayInfos;
                let t = 0;
                this.EbC ? t = i.Velocity.Size() : e && 2 <= e.Num() && (o = i.MotorShapeConfig, t = Math.max(
                        Math.abs(e.Get(0)
                            .WheelSpeed * o.FrontWheelShape.Radius), Math.abs(e.Get(1)
                            .WheelSpeed * o.BackWheelShape.Radius)), ModelManager_1.ModelManager
                    .BattleUiModel.MotorcycleData.DebugLog) && Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "Battle", 17, "MotorcycleControlHud WheelInfo", ["speed0", e.Get(0)
                        .WheelSpeed.toFixed(2)
                    ], ["speed1", e.Get(1)
                        .WheelSpeed.toFixed(2)
                    ], ["radius0", o.FrontWheelShape.Radius.toFixed(2)], ["radius1", o.BackWheelShape.Radius
                        .toFixed(2)
                    ]);
                var s, o, h, e = i.MotorAccelConfig.MaxSpeed;
                this.i3f.SetSpeed(t, e), this.EbC ? (o = this.SbC, h = MathUtils_1.MathUtils.Clamp(this.Ggm
                        .ActorRotationProxy.Pitch, -o, o), this.r3f.SetSpeed(s = (h + o) / (2 * o) * o, o),
                    ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.DebugLog && Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("Battle", 96, "MotorcycleControlHud Soar", ["speed", t],
                        ["mSpeed", e], ["pitch", h], ["value", s])) : (o = i.MotorAccelConfig.PowerAccel
                    .ToMax, h = i.GetCurrentMotorPower(), this.r3f.SetSpeed(h, o), ModelManager_1
                    .ModelManager.BattleUiModel.MotorcycleData.DebugLog && Log_1.Log.CheckInfo() && Log_1
                    .Log.Info("Battle", 17, "MotorcycleControlHud", ["speed", t], ["mSpeed", e], ["acc", h],
                        ["mAcc", o]))
            }
        }
    }
    wtf() {
        var t = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData;
        this.rtf = t.MotorcycleEntityHandle, this.rtf?.Valid ? (this.Ggm = this.rtf.Entity.GetComponent(251),
            this.IbC(), t = this.rtf.Entity.GetComponent(221), this.MbC = t.ListenForTagAddOrRemove(-
                1809415382, (t, i) => {
                    this.EbC = i, this.r3f?.SetSoarMode(i)
                }), this.EbC = t.HasTag(-1809415382), this.r3f.SetSoarMode(this.EbC)) : (this.Ggm = void 0,
            this.IbC())
    }
    IbC() {
        this.MbC && (this.MbC.EndTask(), this.MbC = void 0)
    }
    Tick(t) {
        if (this.IsShowOrShowing) {
            this.stf -= t, this.stf <= 0 && this.Rtf(!1), this.i3f.Tick(t), this.r3f.Tick(t), this.N9f && this
                .e7f(t);
            for (const i of this.MZf) i.Update(t);
            this.fSg(t)
        }
    }
    e7f(t, i = !1) {
        var e = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        e && (e = ControllerHolder_1.ControllerHolder.CameraController.MainModel.CameraRotator.Yaw *
                MathCommon_1.MathCommon.DegToRad - e.ActorForwardProxy.HeadingAngle(), Math.abs(e) < this.O9f ?
                this.j9f(0, i) : this.j9f(1, i), i || this.V9f.Update(t)) && this.GetRootItem()
            .SetAlpha(this.V9f.GetCurPercent())
    }
    j9f(t, i = !1) {
        t === this.q9f && !i || (t = 0 === (this.q9f = t) ? 1 : this.F9f, i ? this.V9f.Init(t, this.G9f) : this
            .V9f.SetTargetPercent(t))
    }
    H9f() {
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("MotorHudAlphaParams");
        t && (0 < t.length && (this.O9f = .5 * t[0] * MathCommon_1.MathCommon.DegToRad), 1 < t.length && (this
            .F9f = t[1]), 2 < t.length) && (this.G9f = t[2] * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    Z6f(t) {
        if (this.X6f !== t) {
            this.X6f = t;
            for (const e of this.MZf) {
                var i = e.ColorMap.get(t);
                i && e.ColorMachine.SetTargetColor(i)
            }
        }
    }
    async RZf() {
        const i = new CustomPromise_1.CustomPromise;
        return ResourceSystem_1.ResourceSystem.LoadAsync(SPEED_COLOR_MPC_PATH, UE.MaterialParameterCollection,
            t => {
                this.SZf = t, i.SetResult(!0)
            }), i.Promise
    }
    LZf() {
        var i = ["MotorHudMainColor", "MotorHudColorA", "MotorHudColorB", "MotorHudPointerColor",
                "MotorHudTextColor", "MotorHudTextStrokeColor", "MotorHudTextGlowColor", "MotorHudDecoColor"
            ],
            e = [this.EZf, this.IZf, this.TZf, this.bZf, this.g5g, this.C5g, this.p5g, this.arv];
        for (let t = 0; t < i.length; t++) {
            var s = new SpeedColorObj,
                o = (s.UpdateFunc = e[t], CommonParamById_1.configCommonParamById.GetStringArrayConfig(i[t]));
            if (o)
                for (let t = 0; t < 3; t++) o[t] && s.ColorMap.set(t, o[t]);
            s.Init(), this.MZf.push(s)
        }
    }
    fSg(t) {
        var i = ModelManager_1.ModelManager.BattleUiModel.MotorcycleData.IsInFirstPersonMode() && !this.aNp;
        this.oHf !== i && ((this.oHf = i) ? this.SPe?.PlaySequencePurely("FPVIn") : this.SPe
                ?.PlaySequencePurely("FPVOut")), i ? 0 === (i = ModelManager_1.ModelManager.InputModel
                .GetAxisValues()
                .get(InputEnums_1.EInputAxis.MoveRight) ?? 0) ? (this.lSg = 0, this.Pnr = this.dSg) : (this
                .lSg = 0 < i ? -this.uSg : this.uSg, this.Pnr = this.cSg) : (this.lSg = 0, this.Pnr = this.mSg),
            this._Sg !== this.lSg && (this._Sg < this.lSg ? (this._Sg += this.Pnr * t, this._Sg = Math.min(this
                    ._Sg, this.lSg)) : (this._Sg -= this.Pnr * t, this._Sg = Math.max(this._Sg, this.lSg)), this
                .Gue.Yaw = this._Sg, this.hSg?.SetUIRelativeRotation(this.Gue))
    }
}
exports.MotorcycleControlHudPanel = MotorcycleControlHudPanel;
//# sourceMappingURL=MotorcycleControlHudPanel.js.map
