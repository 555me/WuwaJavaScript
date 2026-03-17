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
        super(...arguments), this.Lti = !1, this.Pe = void 0, this.tUg = !1, this.iUg = !1, this.rUg = !1, this.oUg = !1, this.nUg = !1, this.sUg = !1, this.aUg = !1, this.hUg = !1, this.nFg = !1, this.sFg = !1, this.ruC = !1, this._at = void 0, this.uat = void 0, this.bJg = void 0, this.wJg = void 0, this.PJg = 0, this.AJg = !1, this.DJg = !1, this.UJg = void 0, this.Icc = void 0, this.A4c = void 0, this.uUg = void 0, this.mUg = void 0, this.aFg = void 0, this.hFg = void 0, this.lFg = void 0, this._Fg = void 0, this.YtC = [], this.pUg = 10, this.vUg = 30, this.yUg = -40, this.SUg = -20, this.uFg = 90, this.cFg = 100, this.JtC = 15, this.ztC = 15, this.MUg = 0, this.EUg = 0, this.IUg = 0, this.ZtC = 0, this.eiC = !1, this.dFg = !1, this.mFg = 0, this.xJg = !1, this.dJs = [], this.tiC = new AiMiSiHudUnitRotateMachine_1.AiMiSiHudUnitRotateMachine, this.iiC = Rotator_1.Rotator.Create(0, 0, 0), this.riC = !1, this.oiC = !1, this.XiC = 0, this.YiC = 0, this.fFg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderX"), this.gFg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderY"), this.dat = () => {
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
        i && t && (Info_1.Info.IsInTouch() || this.xJg || (this.xJg = !0, await this.UNf(i, InputMappingsDefine_1.actionMappings.跳跃), await this.UNf(t, InputMappingsDefine_1.actionMappings.下降)))
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]OnStart"), this.InitTweenAnim(17), this.InitTweenAnim(18), this.InitTweenAnim(19), this.InitTweenAnim(20), this.InitTweenAnim(21), this.InitTweenAnim(22), this.InitTweenAnim(23), this.InitTweenAnim(24), this.InitTweenAnim(25), this.InitTweenAnim(26), this.InitTweenAnim(27), this.InitTweenAnim(47), this.InitTweenAnim(48), this.InitTweenAnim(30), this.InitTweenAnim(31), this.InitTweenAnim(32), this.InitTweenAnim(33), this.InitTweenAnim(34), this.InitTweenAnim(35), this.InitTweenAnim(36), this.InitTweenAnim(37), this.InitTweenAnim(43), this.InitTweenAnim(44), this.InitTweenAnim(49), this.InitTweenAnim(50), this.bJg = this.GetItem(0), this.wJg = this.GetSprite(1), this.Icc = this.GetItem(2), this.A4c = this.GetItem(3), this.uUg = this.GetItem(4), this.mUg = this.GetItem(7), this.aFg = this.GetTexture(38), this.hFg = this.GetTexture(39), this.lFg = this.GetTexture(40), this._Fg = this.GetTexture(41), this.YtC.push(this.GetItem(42)), this.YtC.push(this.GetItem(51)), this.YtC.push(this.GetItem(52)), this.pUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMin"), this.vUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMax"), this.yUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMin"), this.SUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMax"), this.uFg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudHorizonScaleSpeed"), this.cFg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudAltimeterScaleSpeed"), this.JtC = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxPitch"), this.ztC = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxRoll"), this.tiC.Speed = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimSpeed"), this.tiC.Countdown = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimTime"), this.oiC = CommonParamById_1.configCommonParamById.GetBoolConfig("AimisiHudAnimInFight"), this.AJg = !1, this.bJg.SetUIActive(!1), this.RefreshKeyNode(), this.RefreshRotateMachineSpeed()
    }
    async OnBeforeHideAsync() {
        this.uat = new CustomPromise_1.CustomPromise, this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), await this.uat.Promise
    }
    OnBeforeDestroy() {
        this.StopTweenAnim(32), this.StopTweenAnim(33), super.OnBeforeDestroy(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0), this.BJg();
        for (const i of this.dJs) i.Destroy();
        this.dJs.length = 0
    }
    RefreshKeyNode() {
        var i = this.GetItem(45),
            t = this.GetItem(46);
        i && t && (Info_1.Info.IsInTouch() ? (i.SetUIActive(!1), t.SetUIActive(!1)) : (i.SetUIActive(!0), t.SetUIActive(!0), this.xJg || (this.xJg = !0, this.UNf(i, InputMappingsDefine_1.actionMappings.跳跃), this.UNf(t, InputMappingsDefine_1.actionMappings.下降))))
    }
    async UNf(i, t) {
        var s = new InputMultiKeyItem_1.InputMultiKeyItem(!0);
        await s.CreateThenShowByResourceIdAsync("UiItem_HotKeyCombine", i), this.IsDestroyOrDestroying ? s.Destroy() : (this.dJs.push(s), s.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }))
    }
    RefreshRotateMachineSpeed() {
        Info_1.Info.IsInTouch() ? this.tiC.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeedMobile") : this.tiC.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeed")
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
        this.tUg = !0
    }
    SetEnduranceProgress(i) {
        this.PJg = i, this.wJg?.SetFillAmount(i), this.kJg()
    }
    kJg() {
        this.iUg ? this.PJg < 1 ? this.qJg(!0) : this.qJg(!1) : this.qJg(!1, !0)
    }
    qJg(i, t = !1) {
        this.AJg === i && this.DJg === i || ((this.DJg = i) ? (this.BJg(), this.AJg || (this.AJg = !0, this.StopTweenAnim(44), this.PlayTweenAnim(43))) : t ? (this.BJg(), this.AJg && (this.AJg = !1, this.StopTweenAnim(43), this.PlayTweenAnim(44))) : this.UJg || (this.UJg = TimerSystem_1.TimerSystem.Delay(i => {
            this.UJg = void 0, this.DJg || (this.AJg = !1, this.PlayTweenAnim(44))
        }, 1e3)))
    }
    BJg() {
        this.UJg && (TimerSystem_1.TimerSystem.Has(this.UJg) && TimerSystem_1.TimerSystem.Remove(this.UJg), this.UJg = void 0)
    }
    Tick(i) {
        if (super.Tick(i), (this.IsShowOrShowing || this.IsHideOrHiding) && this.Pe && (this.tUg && (this.tUg = !1, this.pO(!1)), this.Pe.IsMechanism && (this.DUg(), this.hUg) && (this.cKu(), this.UUg()), this.niC(), this.siC(i), this.CFg(), this.pFg(), this.riC)) {
            this.riC = !1;
            var t = this.iiC.ToUeRotator();
            for (const s of this.YtC) s.SetUIRelativeRotation(t)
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
        i ? (this.iUg = s, this.rUg = h, this.oUg = e, this.nUg = t, this.sUg = r, this.aUg = o, this.hUg = a, this.nFg = n, this.sFg = m, this.ruC = _, this.TUg(i), this.bUg(i), this.RUg(), this.LUg(), this.wUg(), this.PUg(i), this.AUg(i), this.RefreshModeIcon(), this.RefreshInAir(i), this.RefreshUltraBuff(i), this.ouC(i)) : (this.iUg !== s && (this.iUg = s, this.TUg()), this.rUg !== h && (this.rUg = h, this.bUg()), this.oUg !== e && (this.oUg = e, this.RUg()), this.nUg !== t && (this.nUg = t, this.LUg()), this.sUg !== r && (this.sUg = r, this.wUg()), this.aUg !== o && (this.aUg = o, this.PUg()), this.hUg !== a && (this.hUg = a, this.AUg()), this.nFg !== n && (this.nFg = n, this.RefreshInAir()), this.sFg !== m && (this.sFg = m, this.RefreshUltraBuff()), this.ruC !== _ && (this.ruC = _, this.ouC()))
    }
    TUg(i = !1) {
        this.iUg ? (this.StopTweenAnim(25), this.PlayTweenAnim(22)) : i ? this.PlayTweenAnim(17) : (this.StopTweenAnim(22), this.PlayTweenAnim(25)), this.kJg()
    }
    bUg(i = !1) {
        this.rUg ? (this.StopTweenAnim(21), this.PlayTweenAnim(19)) : i || (this.StopTweenAnim(19), this.PlayTweenAnim(21))
    }
    RUg() {
        this.uUg.SetUIActive(this.oUg), this.mUg.SetUIActive(this.oUg)
    }
    LUg() {}
    wUg() {
        this.sUg && this.PlayTweenAnim(20)
    }
    PUg(i = !1) {
        this.aUg ? (this.StopTweenAnim(48), this.PlayTweenAnim(47)) : i || (this.StopTweenAnim(47), this.PlayTweenAnim(48))
    }
    AUg(i = !1) {
        this.hUg ? (this.StopTweenAnim(24), this.PlayTweenAnim(23)) : i || (this.StopTweenAnim(23), this.PlayTweenAnim(24)), this.Icc.SetUIActive(this.hUg), this.A4c.SetUIActive(this.hUg)
    }
    DUg() {
        var i, t;
        this.Pe.InFight && !this.oiC ? this.aiC(0) : (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Pitch) > this.pUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.pUg, this.vUg, 0, -this.ztC), this.aiC(t)) : i < this.SUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.yUg, this.SUg, this.ztC, 0), this.aiC(t)) : this.aiC(0)
    }
    aiC(i) {
        0 === i && 0 !== this.iiC.Roll ? (this.iiC.Roll = 0, this.riC = !0) : .01 < Math.abs(this.iiC.Roll - i) && (this.iiC.Roll = i, this.riC = !0)
    }
    siC(i) {
        let t = 0;
        t = this.Pe.InFight && !this.oiC ? 0 : ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw, this.tiC.Update(i, t) && (i = this.tiC.CurValue * this.JtC, this.iiC.Pitch !== i) && (this.iiC.Pitch = i, this.riC = !0)
    }
    cKu() {
        var i, t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        t && ((i = Math.round(t.X)) !== this.MUg && (this.MUg = i, this.GetArtText(11).SetText(i.toFixed(0))), (i = Math.round(t.Y)) !== this.EUg && (this.EUg = i, this.GetArtText(12).SetText(i.toFixed(0))), (i = Math.round(t.Z)) !== this.IUg) && (this.IUg = i, this.GetArtText(13).SetText(i.toFixed(0)))
    }
    UUg() {
        var i = new Date,
            i = "" + i.getHours().toString().padStart(2, "0") + i.getMinutes().toString().padStart(2, "0") + "." + i.getSeconds().toString().padStart(2, "0");
        this.GetArtText(14).SetText(i)
    }
    niC() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        if (t)
            if (this.eiC) {
                var s = t.Z - this.ZtC;
                this.ZtC = t.Z;
                let i = 0;
                1 < s ? i = 1 : s < -1 && (i = -1), this.mFg !== i && (1 === (this.mFg = i) ? (this.StopTweenAnim(33), this.PlayTweenAnim(32)) : -1 === i ? (this.StopTweenAnim(32), this.PlayTweenAnim(33)) : (this.StopTweenAnim(32), this.StopTweenAnim(33), this.PlayTweenAnim(31)))
            } else this.ZtC = t.Z, this.eiC = !0
    }
    RefreshModeIcon() {
        this.Pe && (this.Pe.IsModeOne ? (this.GetItem(15).SetAlpha(1), this.GetItem(16).SetAlpha(.168628)) : (this.GetItem(15).SetAlpha(.168628), this.GetItem(16).SetAlpha(1)))
    }
    RefreshInAir(i = !1) {
        this.nFg ? (this.StopTweenAnim(34), this.PlayTweenAnim(30)) : i || (this.StopTweenAnim(30), this.PlayTweenAnim(34))
    }
    RefreshUltraBuff(i = !1) {
        this.sFg ? (this.StopTweenAnim(27), this.PlayTweenAnim(26)) : i || (this.StopTweenAnim(26), this.PlayTweenAnim(27))
    }
    ouC(i = !1) {
        this.ruC ? (this.StopTweenAnim(50), this.PlayTweenAnim(49)) : i || (this.StopTweenAnim(49), this.PlayTweenAnim(50))
    }
    OnHurt() {
        this.PlayTweenAnim(35)
    }
    SetHpPercent(i) {
        i = i <= .2;
        this.dFg !== i && ((this.dFg = i) ? (this.StopTweenAnim(37), this.PlayTweenAnim(36)) : (this.StopTweenAnim(36), this.PlayTweenAnim(37)))
    }
    CFg() {
        var i;
        this.nUg && (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw % this.uFg / this.uFg, Math.abs(this.XiC - i) < .001 || (this.XiC = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]NameSliderX", ["", i]), this.hFg.SetCustomMaterialScalarParameter(this.fFg, i), this.lFg.SetCustomMaterialScalarParameter(this.fFg, -i), this._Fg.SetCustomMaterialScalarParameter(this.fFg, i)))
    }
    pFg() {
        var i = Math.round(this.ZtC) % this.cFg / this.cFg;
        Math.abs(this.YiC - i) < .001 || (this.YiC = i, this.aFg.SetCustomMaterialScalarParameter(this.gFg, i))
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