"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AiMiSiHudUnit = exports.AiMiSiHudData = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../Common/InputKey/InputMultiKeyItem"),
    HudUnitBase_1 = require("../HudUnitBase"),
    AiMiSiHudUnitRotateMachine_1 = require("./AiMiSiHudUnitRotateMachine");
class AiMiSiHudData {
    constructor() {
        this.IsMechanism = !1, this.IsJoint = !1, this.IsSpecialJoint = !1, this.IsSprint = !1, this.InFight = !1, this.IsModeOne = !1, this.InAir = !1, this.IsUltraBuff = !1, this.IsForeground = !1, this.EmptyEndurance = !1
    }
}
exports.AiMiSiHudData = AiMiSiHudData;
const CLOSE_ANIM_TIME = 100;
class AiMiSiHudUnit extends HudUnitBase_1.HudUnitBase {
    constructor() {
        super(...arguments), this.Lti = !1, this.Pe = void 0, this.YDg = !1, this.JDg = !1, this.zDg = !1, this.ZDg = !1, this.eUg = !1, this.tUg = !1, this.iUg = !1, this.rUg = !1, this.bGg = !1, this.RGg = !1, this.u5g = !1, this._at = void 0, this.uat = void 0, this.v4g = void 0, this.y4g = void 0, this.S4g = 0, this.M4g = !1, this.E4g = !1, this.I4g = void 0, this.Icc = void 0, this.A4c = void 0, this.sUg = void 0, this.lUg = void 0, this.LGg = void 0, this.wGg = void 0, this.PGg = void 0, this.AGg = void 0, this.k4g = [], this.dUg = 10, this.mUg = 30, this.fUg = -40, this.gUg = -20, this.DGg = 90, this.UGg = 100, this.q4g = 15, this.O4g = 15, this.CUg = 0, this.pUg = 0, this.vUg = 0, this.G4g = 0, this.F4g = !1, this.xGg = !1, this.BGg = 0, this.T4g = !1, this.dJs = [], this.N4g = new AiMiSiHudUnitRotateMachine_1.AiMiSiHudUnitRotateMachine, this.V4g = Rotator_1.Rotator.Create(0, 0, 0), this.H4g = !1, this.j4g = !1, this.Z4g = 0, this.e5g = 0, this.kGg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderX"), this.qGg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderY"), this.dat = () => {
            this._at = void 0, this.uat.SetResult(), this.uat = void 0
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIArtText],
            [12, UE.UIArtText],
            [13, UE.UIArtText],
            [14, UE.UIArtText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [30, UE.UIItem],
            [31, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UIItem],
            [37, UE.UIItem],
            [38, UE.UITexture],
            [39, UE.UITexture],
            [40, UE.UITexture],
            [41, UE.UITexture],
            [42, UE.UIItem],
            [43, UE.UIItem],
            [44, UE.UIItem],
            [45, UE.UIItem],
            [46, UE.UIItem],
            [47, UE.UIItem],
            [48, UE.UIItem],
            [49, UE.UIItem],
            [50, UE.UIItem],
            [51, UE.UIItem],
            [52, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var i = this.GetItem(45),
            t = this.GetItem(46);
        i && t && (Info_1.Info.IsInTouch() || this.T4g || (this.T4g = !0, await this.DNf(i, InputMappingsDefine_1.actionMappings.跳跃), await this.DNf(t, InputMappingsDefine_1.actionMappings.下降)))
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]OnStart"), this.InitTweenAnim(17), this.InitTweenAnim(18), this.InitTweenAnim(19), this.InitTweenAnim(20), this.InitTweenAnim(21), this.InitTweenAnim(22), this.InitTweenAnim(23), this.InitTweenAnim(24), this.InitTweenAnim(25), this.InitTweenAnim(26), this.InitTweenAnim(27), this.InitTweenAnim(47), this.InitTweenAnim(48), this.InitTweenAnim(30), this.InitTweenAnim(31), this.InitTweenAnim(32), this.InitTweenAnim(33), this.InitTweenAnim(34), this.InitTweenAnim(35), this.InitTweenAnim(36), this.InitTweenAnim(37), this.InitTweenAnim(43), this.InitTweenAnim(44), this.InitTweenAnim(49), this.InitTweenAnim(50), this.v4g = this.GetItem(0), this.y4g = this.GetSprite(1), this.Icc = this.GetItem(2), this.A4c = this.GetItem(3), this.sUg = this.GetItem(4), this.lUg = this.GetItem(7), this.LGg = this.GetTexture(38), this.wGg = this.GetTexture(39), this.PGg = this.GetTexture(40), this.AGg = this.GetTexture(41), this.k4g.push(this.GetItem(42)), this.k4g.push(this.GetItem(51)), this.k4g.push(this.GetItem(52)), this.dUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMin"), this.mUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMax"), this.fUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMin"), this.gUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMax"), this.DGg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudHorizonScaleSpeed"), this.UGg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudAltimeterScaleSpeed"), this.q4g = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxPitch"), this.O4g = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxRoll"), this.N4g.Speed = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimSpeed"), this.N4g.Countdown = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimTime"), this.j4g = CommonParamById_1.configCommonParamById.GetBoolConfig("AimisiHudAnimInFight"), this.M4g = !1, this.v4g.SetUIActive(!1), this.RefreshKeyNode(), this.RefreshRotateMachineSpeed()
    }
    async OnBeforeHideAsync() {
        this.uat = new CustomPromise_1.CustomPromise, this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), await this.uat.Promise
    }
    OnBeforeDestroy() {
        this.StopTweenAnim(32), this.StopTweenAnim(33), super.OnBeforeDestroy(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0), this.b4g();
        for (const i of this.dJs) i.Destroy();
        this.dJs.length = 0
    }
    RefreshKeyNode() {
        var i = this.GetItem(45),
            t = this.GetItem(46);
        i && t && (Info_1.Info.IsInTouch() ? (i.SetUIActive(!1), t.SetUIActive(!1)) : (i.SetUIActive(!0), t.SetUIActive(!0), this.T4g || (this.T4g = !0, this.DNf(i, InputMappingsDefine_1.actionMappings.跳跃), this.DNf(t, InputMappingsDefine_1.actionMappings.下降))))
    }
    async DNf(i, t) {
        var s = new InputMultiKeyItem_1.InputMultiKeyItem(!0);
        await s.CreateThenShowByResourceIdAsync("UiItem_HotKeyCombine", i), this.IsDestroyOrDestroying ? s.Destroy() : (this.dJs.push(s), s.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }))
    }
    RefreshRotateMachineSpeed() {
        Info_1.Info.IsInTouch() ? this.N4g.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeedMobile") : this.N4g.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeed")
    }
    InitData(i) {
        this.Pe = i, this.pO(!0)
    }
    SetTargetVisible(i) {
        this.Lti = i, this.SetVisible(i)
    }
    SetActive(i) {
        i && !this.Lti || super.SetActive(i)
    }
    MarkDataDirty() {
        this.YDg = !0
    }
    SetEnduranceProgress(i) {
        this.S4g = i, this.y4g?.SetFillAmount(i), this.R4g()
    }
    R4g() {
        this.JDg ? this.S4g < 1 ? this.L4g(!0) : this.L4g(!1) : this.L4g(!1, !0)
    }
    L4g(i, t = !1) {
        this.M4g === i && this.E4g === i || ((this.E4g = i) ? (this.b4g(), this.M4g || (this.M4g = !0, this.StopTweenAnim(44), this.PlayTweenAnim(43))) : t ? (this.b4g(), this.M4g && (this.M4g = !1, this.StopTweenAnim(43), this.PlayTweenAnim(44))) : this.I4g || (this.I4g = TimerSystem_1.TimerSystem.Delay(i => {
            this.I4g = void 0, this.E4g || (this.M4g = !1, this.PlayTweenAnim(44))
        }, 1e3)))
    }
    b4g() {
        this.I4g && (TimerSystem_1.TimerSystem.Has(this.I4g) && TimerSystem_1.TimerSystem.Remove(this.I4g), this.I4g = void 0)
    }
    Tick(i) {
        if (super.Tick(i), (this.IsShowOrShowing || this.IsHideOrHiding) && this.Pe && (this.YDg && (this.YDg = !1, this.pO(!1)), this.Pe.IsMechanism && (this.RUg(), this.rUg) && (this.cKu(), this.LUg()), this.$4g(), this.W4g(i), this.OGg(), this.GGg(), this.H4g)) {
            this.H4g = !1;
            var t = this.V4g.ToUeRotator();
            for (const s of this.k4g) s.SetUIRelativeRotation(t)
        }
    }
    pO(i = !1) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]刷新", ["isInit", i]);
        var t = this.Pe.IsJoint || this.Pe.IsSpecialJoint,
            s = this.Pe.IsMechanism,
            h = t,
            e = !t && this.Pe.IsMechanism,
            t = t || this.Pe.IsMechanism,
            r = this.Pe.IsSpecialJoint,
            o = this.Pe.IsSprint,
            a = !this.Pe.InFight && !this.Pe.IsUltraBuff,
            n = s && this.Pe.InAir && this.Pe.IsForeground,
            m = this.Pe.IsUltraBuff,
            _ = this.Pe.EmptyEndurance;
        i ? (this.JDg = s, this.zDg = h, this.ZDg = e, this.eUg = t, this.tUg = r, this.iUg = o, this.rUg = a, this.bGg = n, this.RGg = m, this.u5g = _, this.yUg(i), this.SUg(i), this.MUg(), this.EUg(), this.IUg(), this.TUg(i), this.bUg(i), this.RefreshModeIcon(), this.RefreshInAir(i), this.RefreshUltraBuff(i), this.c5g(i)) : (this.JDg !== s && (this.JDg = s, this.yUg()), this.zDg !== h && (this.zDg = h, this.SUg()), this.ZDg !== e && (this.ZDg = e, this.MUg()), this.eUg !== t && (this.eUg = t, this.EUg()), this.tUg !== r && (this.tUg = r, this.IUg()), this.iUg !== o && (this.iUg = o, this.TUg()), this.rUg !== a && (this.rUg = a, this.bUg()), this.bGg !== n && (this.bGg = n, this.RefreshInAir()), this.RGg !== m && (this.RGg = m, this.RefreshUltraBuff()), this.u5g !== _ && (this.u5g = _, this.c5g()))
    }
    yUg(i = !1) {
        this.JDg ? (this.StopTweenAnim(25), this.PlayTweenAnim(22)) : i ? this.PlayTweenAnim(17) : (this.StopTweenAnim(22), this.PlayTweenAnim(25)), this.R4g()
    }
    SUg(i = !1) {
        this.zDg ? (this.StopTweenAnim(21), this.PlayTweenAnim(19)) : i || (this.StopTweenAnim(19), this.PlayTweenAnim(21))
    }
    MUg() {
        this.sUg.SetUIActive(this.ZDg), this.lUg.SetUIActive(this.ZDg)
    }
    EUg() {}
    IUg() {
        this.tUg && this.PlayTweenAnim(20)
    }
    TUg(i = !1) {
        this.iUg ? (this.StopTweenAnim(48), this.PlayTweenAnim(47)) : i || (this.StopTweenAnim(47), this.PlayTweenAnim(48))
    }
    bUg(i = !1) {
        this.rUg ? (this.StopTweenAnim(24), this.PlayTweenAnim(23)) : i || (this.StopTweenAnim(23), this.PlayTweenAnim(24)), this.Icc.SetUIActive(this.rUg), this.A4c.SetUIActive(this.rUg)
    }
    RUg() {
        var i, t;
        this.Pe.InFight && !this.j4g ? this.Q4g(0) : (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Pitch) > this.dUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.dUg, this.mUg, 0, -this.O4g), this.Q4g(t)) : i < this.gUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.fUg, this.gUg, this.O4g, 0), this.Q4g(t)) : this.Q4g(0)
    }
    Q4g(i) {
        0 === i && 0 !== this.V4g.Roll ? (this.V4g.Roll = 0, this.H4g = !0) : .01 < Math.abs(this.V4g.Roll - i) && (this.V4g.Roll = i, this.H4g = !0)
    }
    W4g(i) {
        let t = 0;
        t = this.Pe.InFight && !this.j4g ? 0 : ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw, this.N4g.Update(i, t) && (i = this.N4g.CurValue * this.q4g, this.V4g.Pitch !== i) && (this.V4g.Pitch = i, this.H4g = !0)
    }
    cKu() {
        var i, t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        t && ((i = Math.round(t.X)) !== this.CUg && (this.CUg = i, this.GetArtText(11).SetText(i.toFixed(0))), (i = Math.round(t.Y)) !== this.pUg && (this.pUg = i, this.GetArtText(12).SetText(i.toFixed(0))), (i = Math.round(t.Z)) !== this.vUg) && (this.vUg = i, this.GetArtText(13).SetText(i.toFixed(0)))
    }
    LUg() {
        var i = new Date,
            i = "" + i.getHours().toString().padStart(2, "0") + i.getMinutes().toString().padStart(2, "0") + "." + i.getSeconds().toString().padStart(2, "0");
        this.GetArtText(14).SetText(i)
    }
    $4g() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        if (t)
            if (this.F4g) {
                var s = t.Z - this.G4g;
                this.G4g = t.Z;
                let i = 0;
                1 < s ? i = 1 : s < -1 && (i = -1), this.BGg !== i && (1 === (this.BGg = i) ? (this.StopTweenAnim(33), this.PlayTweenAnim(32)) : -1 === i ? (this.StopTweenAnim(32), this.PlayTweenAnim(33)) : (this.StopTweenAnim(32), this.StopTweenAnim(33), this.PlayTweenAnim(31)))
            } else this.G4g = t.Z, this.F4g = !0
    }
    RefreshModeIcon() {
        this.Pe && (this.Pe.IsModeOne ? (this.GetItem(15).SetAlpha(1), this.GetItem(16).SetAlpha(.168628)) : (this.GetItem(15).SetAlpha(.168628), this.GetItem(16).SetAlpha(1)))
    }
    RefreshInAir(i = !1) {
        this.bGg ? (this.StopTweenAnim(34), this.PlayTweenAnim(30)) : i || (this.StopTweenAnim(30), this.PlayTweenAnim(34))
    }
    RefreshUltraBuff(i = !1) {
        this.RGg ? (this.StopTweenAnim(27), this.PlayTweenAnim(26)) : i || (this.StopTweenAnim(26), this.PlayTweenAnim(27))
    }
    c5g(i = !1) {
        this.u5g ? (this.StopTweenAnim(50), this.PlayTweenAnim(49)) : i || (this.StopTweenAnim(49), this.PlayTweenAnim(50))
    }
    OnHurt() {
        this.PlayTweenAnim(35)
    }
    SetHpPercent(i) {
        i = i <= .2;
        this.xGg !== i && ((this.xGg = i) ? (this.StopTweenAnim(37), this.PlayTweenAnim(36)) : (this.StopTweenAnim(36), this.PlayTweenAnim(37)))
    }
    OGg() {
        var i;
        this.eUg && (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw % this.DGg / this.DGg, Math.abs(this.Z4g - i) < .001 || (this.Z4g = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]NameSliderX", ["", i]), this.wGg.SetCustomMaterialScalarParameter(this.kGg, i), this.PGg.SetCustomMaterialScalarParameter(this.kGg, -i), this.AGg.SetCustomMaterialScalarParameter(this.kGg, i)))
    }
    GGg() {
        var i = this.vUg % this.UGg / this.UGg;
        Math.abs(this.e5g - i) < .001 || (this.e5g = i, this.LGg.SetCustomMaterialScalarParameter(this.qGg, i))
    }
    PlayTweenAnim(i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]PlayTweenAnim", ["", i]), super.PlayTweenAnim(i)
    }
    StopTweenAnim(i) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]StopTweenAnim", ["", i]), super.StopTweenAnim(i)
    }
}
exports.AiMiSiHudUnit = AiMiSiHudUnit;
//# sourceMappingURL=AiMiSiHudUnit.js.map