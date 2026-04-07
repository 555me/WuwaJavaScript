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
        super(...arguments), this.Lti = !1, this.Pe = void 0, this.nUg = !1, this.sUg = !1, this.aUg = !1, this.hUg = !1, this.lUg = !1, this._Ug = !1, this.uUg = !1, this.cUg = !1, this.pFg = !1, this.vFg = !1, this.vcC = !1, this._at = void 0, this.uat = void 0, this.XJg = void 0, this.YJg = void 0, this.JJg = 0, this.zJg = !1, this.ZJg = !1, this.ezg = void 0, this.Icc = void 0, this.A4c = void 0, this.fUg = void 0, this.pUg = void 0, this.yFg = void 0, this.SFg = void 0, this.MFg = void 0, this.EFg = void 0, this.viC = [], this.MUg = 10, this.EUg = 30, this.IUg = -40, this.TUg = -20, this.IFg = 90, this.TFg = 100, this.yiC = 15, this.SiC = 15, this.bUg = 0, this.RUg = 0, this.LUg = 0, this.MiC = 0, this.EiC = !1, this.bFg = !1, this.RFg = 0, this.tzg = !1, this.dJs = [], this.IiC = new AiMiSiHudUnitRotateMachine_1.AiMiSiHudUnitRotateMachine, this.TiC = Rotator_1.Rotator.Create(0, 0, 0), this.RiC = !1, this.biC = !1, this.ArC = 0, this.DrC = 0, this.LFg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderX"), this.wFg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderY"), this.dat = () => {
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
        i && t && (Info_1.Info.IsInTouch() || this.tzg || (this.tzg = !0, await this.UNf(i, InputMappingsDefine_1.actionMappings.跳跃), await this.UNf(t, InputMappingsDefine_1.actionMappings.下降)))
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]OnStart"), this.InitTweenAnim(17), this.InitTweenAnim(18), this.InitTweenAnim(19), this.InitTweenAnim(20), this.InitTweenAnim(21), this.InitTweenAnim(22), this.InitTweenAnim(23), this.InitTweenAnim(24), this.InitTweenAnim(25), this.InitTweenAnim(26), this.InitTweenAnim(27), this.InitTweenAnim(47), this.InitTweenAnim(48), this.InitTweenAnim(30), this.InitTweenAnim(31), this.InitTweenAnim(32), this.InitTweenAnim(33), this.InitTweenAnim(34), this.InitTweenAnim(35), this.InitTweenAnim(36), this.InitTweenAnim(37), this.InitTweenAnim(43), this.InitTweenAnim(44), this.InitTweenAnim(49), this.InitTweenAnim(50), this.XJg = this.GetItem(0), this.YJg = this.GetSprite(1), this.Icc = this.GetItem(2), this.A4c = this.GetItem(3), this.fUg = this.GetItem(4), this.pUg = this.GetItem(7), this.yFg = this.GetTexture(38), this.SFg = this.GetTexture(39), this.MFg = this.GetTexture(40), this.EFg = this.GetTexture(41), this.viC.push(this.GetItem(42)), this.viC.push(this.GetItem(51)), this.viC.push(this.GetItem(52)), this.MUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMin"), this.EUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMax"), this.IUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMin"), this.TUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMax"), this.IFg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudHorizonScaleSpeed"), this.TFg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudAltimeterScaleSpeed"), this.yiC = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxPitch"), this.SiC = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxRoll"), this.IiC.Speed = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimSpeed"), this.IiC.Countdown = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimTime"), this.biC = CommonParamById_1.configCommonParamById.GetBoolConfig("AimisiHudAnimInFight"), this.zJg = !1, this.XJg.SetUIActive(!1), this.RefreshKeyNode(), this.RefreshRotateMachineSpeed()
    }
    async OnBeforeHideAsync() {
        this.uat = new CustomPromise_1.CustomPromise, this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), await this.uat.Promise
    }
    OnBeforeDestroy() {
        this.StopTweenAnim(32), this.StopTweenAnim(33), super.OnBeforeDestroy(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0), this.izg();
        for (const i of this.dJs) i.Destroy();
        this.dJs.length = 0
    }
    RefreshKeyNode() {
        var i = this.GetItem(45),
            t = this.GetItem(46);
        i && t && (Info_1.Info.IsInTouch() ? (i.SetUIActive(!1), t.SetUIActive(!1)) : (i.SetUIActive(!0), t.SetUIActive(!0), this.tzg || (this.tzg = !0, this.UNf(i, InputMappingsDefine_1.actionMappings.跳跃), this.UNf(t, InputMappingsDefine_1.actionMappings.下降))))
    }
    async UNf(i, t) {
        var s = new InputMultiKeyItem_1.InputMultiKeyItem(!0);
        await s.CreateThenShowByResourceIdAsync("UiItem_HotKeyCombine", i), this.IsDestroyOrDestroying ? s.Destroy() : (this.dJs.push(s), s.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }))
    }
    RefreshRotateMachineSpeed() {
        Info_1.Info.IsInTouch() ? this.IiC.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeedMobile") : this.IiC.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeed")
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
        this.nUg = !0
    }
    SetEnduranceProgress(i) {
        this.JJg = i, this.YJg?.SetFillAmount(i), this.rzg()
    }
    rzg() {
        this.sUg ? this.JJg < 1 ? this.ozg(!0) : this.ozg(!1) : this.ozg(!1, !0)
    }
    ozg(i, t = !1) {
        this.zJg === i && this.ZJg === i || ((this.ZJg = i) ? (this.izg(), this.zJg || (this.zJg = !0, this.StopTweenAnim(44), this.PlayTweenAnim(43))) : t ? (this.izg(), this.zJg && (this.zJg = !1, this.StopTweenAnim(43), this.PlayTweenAnim(44))) : this.ezg || (this.ezg = TimerSystem_1.TimerSystem.Delay(i => {
            this.ezg = void 0, this.ZJg || (this.zJg = !1, this.PlayTweenAnim(44))
        }, 1e3)))
    }
    izg() {
        this.ezg && (TimerSystem_1.TimerSystem.Has(this.ezg) && TimerSystem_1.TimerSystem.Remove(this.ezg), this.ezg = void 0)
    }
    Tick(i) {
        if (super.Tick(i), (this.IsShowOrShowing || this.IsHideOrHiding) && this.Pe && (this.nUg && (this.nUg = !1, this.pO(!1)), this.Pe.IsMechanism && (this.kUg(), this.cUg) && (this.cKu(), this.qUg()), this.LiC(), this.wiC(i), this.PFg(), this.AFg(), this.RiC)) {
            this.RiC = !1;
            var t = this.TiC.ToUeRotator();
            for (const s of this.viC) s.SetUIRelativeRotation(t)
        }
    }
    pO(i = !1) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Temp", 17, "[AiMiSiHud]刷新", ["isInit", i]);
        var t = this.Pe.IsJoint || this.Pe.IsSpecialJoint,
            s = this.Pe.IsMechanism && this.Pe.IsForeground,
            h = t,
            e = !t && this.Pe.IsMechanism,
            t = t || this.Pe.IsMechanism,
            r = this.Pe.IsSpecialJoint,
            o = this.Pe.IsSprint,
            a = !this.Pe.InFight && !this.Pe.IsUltraBuff,
            n = s && this.Pe.InAir && this.Pe.IsForeground,
            m = this.Pe.IsUltraBuff,
            _ = this.Pe.EmptyEndurance;
        i ? (this.sUg = s, this.aUg = h, this.hUg = e, this.lUg = t, this._Ug = r, this.uUg = o, this.cUg = a, this.pFg = n, this.vFg = m, this.vcC = _, this.wUg(i), this.PUg(i), this.AUg(), this.DUg(), this.UUg(), this.xUg(i), this.BUg(i), this.RefreshModeIcon(), this.RefreshInAir(i), this.RefreshUltraBuff(i), this.ycC(i)) : (this.sUg !== s && (this.sUg = s, this.wUg()), this.aUg !== h && (this.aUg = h, this.PUg()), this.hUg !== e && (this.hUg = e, this.AUg()), this.lUg !== t && (this.lUg = t, this.DUg()), this._Ug !== r && (this._Ug = r, this.UUg()), this.uUg !== o && (this.uUg = o, this.xUg()), this.cUg !== a && (this.cUg = a, this.BUg()), this.pFg !== n && (this.pFg = n, this.RefreshInAir()), this.vFg !== m && (this.vFg = m, this.RefreshUltraBuff()), this.vcC !== _ && (this.vcC = _, this.ycC()))
    }
    wUg(i = !1) {
        this.sUg ? (this.StopTweenAnim(25), this.PlayTweenAnim(22)) : i ? this.PlayTweenAnim(17) : (this.StopTweenAnim(22), this.PlayTweenAnim(25)), this.rzg()
    }
    PUg(i = !1) {
        this.aUg ? (this.StopTweenAnim(21), this.PlayTweenAnim(19)) : i || (this.StopTweenAnim(19), this.PlayTweenAnim(21))
    }
    AUg() {
        this.fUg.SetUIActive(this.hUg), this.pUg.SetUIActive(this.hUg)
    }
    DUg() {}
    UUg() {
        this._Ug && this.PlayTweenAnim(20)
    }
    xUg(i = !1) {
        this.uUg ? (this.StopTweenAnim(48), this.PlayTweenAnim(47)) : i || (this.StopTweenAnim(47), this.PlayTweenAnim(48))
    }
    BUg(i = !1) {
        this.cUg ? (this.StopTweenAnim(24), this.PlayTweenAnim(23)) : i || (this.StopTweenAnim(23), this.PlayTweenAnim(24)), this.Icc.SetUIActive(this.cUg), this.A4c.SetUIActive(this.cUg)
    }
    kUg() {
        var i, t;
        this.Pe.InFight && !this.biC ? this.PiC(0) : (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Pitch) > this.MUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.MUg, this.EUg, 0, -this.SiC), this.PiC(t)) : i < this.TUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.IUg, this.TUg, this.SiC, 0), this.PiC(t)) : this.PiC(0)
    }
    PiC(i) {
        0 === i && 0 !== this.TiC.Roll ? (this.TiC.Roll = 0, this.RiC = !0) : .01 < Math.abs(this.TiC.Roll - i) && (this.TiC.Roll = i, this.RiC = !0)
    }
    wiC(i) {
        let t = 0;
        t = this.Pe.InFight && !this.biC ? 0 : ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw, this.IiC.Update(i, t) && (i = this.IiC.CurValue * this.yiC, this.TiC.Pitch !== i) && (this.TiC.Pitch = i, this.RiC = !0)
    }
    cKu() {
        var i, t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        t && ((i = Math.round(t.X)) !== this.bUg && (this.bUg = i, this.GetArtText(11).SetText(i.toFixed(0))), (i = Math.round(t.Y)) !== this.RUg && (this.RUg = i, this.GetArtText(12).SetText(i.toFixed(0))), (i = Math.round(t.Z)) !== this.LUg) && (this.LUg = i, this.GetArtText(13).SetText(i.toFixed(0)))
    }
    qUg() {
        var i = new Date,
            i = "" + i.getHours().toString().padStart(2, "0") + i.getMinutes().toString().padStart(2, "0") + "." + i.getSeconds().toString().padStart(2, "0");
        this.GetArtText(14).SetText(i)
    }
    LiC() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        if (t)
            if (this.EiC) {
                var s = t.Z - this.MiC;
                this.MiC = t.Z;
                let i = 0;
                1 < s ? i = 1 : s < -1 && (i = -1), this.RFg !== i && (1 === (this.RFg = i) ? (this.StopTweenAnim(33), this.PlayTweenAnim(32)) : -1 === i ? (this.StopTweenAnim(32), this.PlayTweenAnim(33)) : (this.StopTweenAnim(32), this.StopTweenAnim(33), this.PlayTweenAnim(31)))
            } else this.MiC = t.Z, this.EiC = !0
    }
    RefreshModeIcon() {
        this.Pe && (this.Pe.IsModeOne ? (this.GetItem(15).SetAlpha(1), this.GetItem(16).SetAlpha(.168628)) : (this.GetItem(15).SetAlpha(.168628), this.GetItem(16).SetAlpha(1)))
    }
    RefreshInAir(i = !1) {
        this.pFg ? (this.StopTweenAnim(34), this.PlayTweenAnim(30)) : i || (this.StopTweenAnim(30), this.PlayTweenAnim(34))
    }
    RefreshUltraBuff(i = !1) {
        this.vFg ? (this.StopTweenAnim(27), this.PlayTweenAnim(26)) : i || (this.StopTweenAnim(26), this.PlayTweenAnim(27))
    }
    ycC(i = !1) {
        this.vcC ? (this.StopTweenAnim(50), this.PlayTweenAnim(49)) : i || (this.StopTweenAnim(49), this.PlayTweenAnim(50))
    }
    OnHurt() {
        this.PlayTweenAnim(35)
    }
    SetHpPercent(i) {
        i = i <= .2;
        this.bFg !== i && ((this.bFg = i) ? (this.StopTweenAnim(37), this.PlayTweenAnim(36)) : (this.StopTweenAnim(36), this.PlayTweenAnim(37)))
    }
    PFg() {
        var i;
        this.lUg && (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw % this.IFg / this.IFg, Math.abs(this.ArC - i) < .001 || (this.ArC = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]NameSliderX", ["", i]), this.SFg.SetCustomMaterialScalarParameter(this.LFg, i), this.MFg.SetCustomMaterialScalarParameter(this.LFg, -i), this.EFg.SetCustomMaterialScalarParameter(this.LFg, i)))
    }
    AFg() {
        var i = Math.round(this.MiC) % this.TFg / this.TFg;
        Math.abs(this.DrC - i) < .001 || (this.DrC = i, this.yFg.SetCustomMaterialScalarParameter(this.wFg, i))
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