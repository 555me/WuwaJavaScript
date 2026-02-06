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
        super(...arguments), this.Lti = !1, this.Pe = void 0, this.YDg = !1, this.JDg = !1, this.zDg = !1, this.ZDg = !1, this.eUg = !1, this.tUg = !1, this.iUg = !1, this.rUg = !1, this.bGg = !1, this.RGg = !1, this.O$g = !1, this._at = void 0, this.uat = void 0, this.vHg = void 0, this.yHg = void 0, this.SHg = 0, this.MHg = !1, this.EHg = !1, this.IHg = void 0, this.Icc = void 0, this.A4c = void 0, this.sUg = void 0, this.lUg = void 0, this.LGg = void 0, this.wGg = void 0, this.PGg = void 0, this.AGg = void 0, this.JHg = [], this.dUg = 10, this.mUg = 30, this.fUg = -40, this.gUg = -20, this.DGg = 90, this.UGg = 100, this.zHg = 15, this.ZHg = 15, this.CUg = 0, this.pUg = 0, this.vUg = 0, this.ejg = 0, this.tjg = !1, this.xGg = !1, this.BGg = 0, this.THg = !1, this.dJs = [], this.ijg = new AiMiSiHudUnitRotateMachine_1.AiMiSiHudUnitRotateMachine, this.rjg = Rotator_1.Rotator.Create(0, 0, 0), this.ojg = !1, this.njg = !1, this.Ijg = 0, this.Tjg = 0, this.kGg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderX"), this.qGg = FNameUtil_1.FNameUtil.GetDynamicFName("SliderY"), this.dat = () => {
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
        i && t && (Info_1.Info.IsInTouch() || this.THg || (this.THg = !0, await this.DNf(i, InputMappingsDefine_1.actionMappings.跳跃), await this.DNf(t, InputMappingsDefine_1.actionMappings.下降)))
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]OnStart"), this.InitTweenAnim(17), this.InitTweenAnim(18), this.InitTweenAnim(19), this.InitTweenAnim(20), this.InitTweenAnim(21), this.InitTweenAnim(22), this.InitTweenAnim(23), this.InitTweenAnim(24), this.InitTweenAnim(25), this.InitTweenAnim(26), this.InitTweenAnim(27), this.InitTweenAnim(47), this.InitTweenAnim(48), this.InitTweenAnim(30), this.InitTweenAnim(31), this.InitTweenAnim(32), this.InitTweenAnim(33), this.InitTweenAnim(34), this.InitTweenAnim(35), this.InitTweenAnim(36), this.InitTweenAnim(37), this.InitTweenAnim(43), this.InitTweenAnim(44), this.InitTweenAnim(49), this.InitTweenAnim(50), this.vHg = this.GetItem(0), this.yHg = this.GetSprite(1), this.Icc = this.GetItem(2), this.A4c = this.GetItem(3), this.sUg = this.GetItem(4), this.lUg = this.GetItem(7), this.LGg = this.GetTexture(38), this.wGg = this.GetTexture(39), this.PGg = this.GetTexture(40), this.AGg = this.GetTexture(41), this.JHg.push(this.GetItem(42)), this.JHg.push(this.GetItem(51)), this.JHg.push(this.GetItem(52)), this.dUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMin"), this.mUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchUpMax"), this.fUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMin"), this.gUg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudPitchDownMax"), this.DGg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudHorizonScaleSpeed"), this.UGg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudAltimeterScaleSpeed"), this.zHg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxPitch"), this.ZHg = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudMaxRoll"), this.ijg.Speed = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimSpeed"), this.ijg.Countdown = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudRollAnimTime"), this.njg = CommonParamById_1.configCommonParamById.GetBoolConfig("AimisiHudAnimInFight"), this.MHg = !1, this.vHg.SetUIActive(!1), this.RefreshKeyNode(), this.RefreshRotateMachineSpeed()
    }
    async OnBeforeHideAsync() {
        this.uat = new CustomPromise_1.CustomPromise, this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), await this.uat.Promise
    }
    OnBeforeDestroy() {
        this.StopTweenAnim(32), this.StopTweenAnim(33), super.OnBeforeDestroy(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0), this.RHg();
        for (const i of this.dJs) i.Destroy();
        this.dJs.length = 0
    }
    RefreshKeyNode() {
        var i = this.GetItem(45),
            t = this.GetItem(46);
        i && t && (Info_1.Info.IsInTouch() ? (i.SetUIActive(!1), t.SetUIActive(!1)) : (i.SetUIActive(!0), t.SetUIActive(!0), this.THg || (this.THg = !0, this.DNf(i, InputMappingsDefine_1.actionMappings.跳跃), this.DNf(t, InputMappingsDefine_1.actionMappings.下降))))
    }
    async DNf(i, t) {
        var s = new InputMultiKeyItem_1.InputMultiKeyItem(!0);
        await s.CreateThenShowByResourceIdAsync("UiItem_HotKeyCombine", i), this.IsDestroyOrDestroying ? s.Destroy() : (this.dJs.push(s), s.RefreshByActionOrAxis({
            ActionOrAxisName: t
        }))
    }
    RefreshRotateMachineSpeed() {
        Info_1.Info.IsInTouch() ? this.ijg.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeedMobile") : this.ijg.YawSpeedMin = CommonParamById_1.configCommonParamById.GetFloatConfig("AimisiHudCameraRotateMinSpeed")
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
        this.SHg = i, this.yHg?.SetFillAmount(i), this.bHg()
    }
    bHg() {
        this.JDg ? this.SHg < 1 ? this.LHg(!0) : this.LHg(!1) : this.LHg(!1, !0)
    }
    LHg(i, t = !1) {
        this.MHg === i && this.EHg === i || ((this.EHg = i) ? (this.RHg(), this.MHg || (this.MHg = !0, this.StopTweenAnim(44), this.PlayTweenAnim(43))) : t ? (this.RHg(), this.MHg && (this.MHg = !1, this.StopTweenAnim(43), this.PlayTweenAnim(44))) : this.IHg || (this.IHg = TimerSystem_1.TimerSystem.Delay(i => {
            this.IHg = void 0, this.EHg || (this.MHg = !1, this.PlayTweenAnim(44))
        }, 1e3)))
    }
    RHg() {
        this.IHg && (TimerSystem_1.TimerSystem.Has(this.IHg) && TimerSystem_1.TimerSystem.Remove(this.IHg), this.IHg = void 0)
    }
    Tick(i) {
        if (super.Tick(i), (this.IsShowOrShowing || this.IsHideOrHiding) && this.Pe && (this.YDg && (this.YDg = !1, this.pO(!1)), this.Pe.IsMechanism && (this.RUg(), this.rUg) && (this.cKu(), this.LUg()), this.sjg(), this.ajg(i), this.OGg(), this.GGg(), this.ojg)) {
            this.ojg = !1;
            var t = this.rjg.ToUeRotator();
            for (const s of this.JHg) s.SetUIRelativeRotation(t)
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
        i ? (this.JDg = s, this.zDg = h, this.ZDg = e, this.eUg = t, this.tUg = r, this.iUg = o, this.rUg = a, this.bGg = n, this.RGg = m, this.O$g = _, this.yUg(i), this.SUg(i), this.MUg(), this.EUg(), this.IUg(), this.TUg(i), this.bUg(i), this.RefreshModeIcon(), this.RefreshInAir(i), this.RefreshUltraBuff(i), this.G$g(i)) : (this.JDg !== s && (this.JDg = s, this.yUg()), this.zDg !== h && (this.zDg = h, this.SUg()), this.ZDg !== e && (this.ZDg = e, this.MUg()), this.eUg !== t && (this.eUg = t, this.EUg()), this.tUg !== r && (this.tUg = r, this.IUg()), this.iUg !== o && (this.iUg = o, this.TUg()), this.rUg !== a && (this.rUg = a, this.bUg()), this.bGg !== n && (this.bGg = n, this.RefreshInAir()), this.RGg !== m && (this.RGg = m, this.RefreshUltraBuff()), this.O$g !== _ && (this.O$g = _, this.G$g()))
    }
    yUg(i = !1) {
        this.JDg ? (this.StopTweenAnim(25), this.PlayTweenAnim(22)) : i ? this.PlayTweenAnim(17) : (this.StopTweenAnim(22), this.PlayTweenAnim(25)), this.bHg()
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
        this.Pe.InFight && !this.njg ? this.hjg(0) : (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Pitch) > this.dUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.dUg, this.mUg, 0, -this.ZHg), this.hjg(t)) : i < this.gUg ? (t = MathUtils_1.MathUtils.RangeClamp(i, this.fUg, this.gUg, this.ZHg, 0), this.hjg(t)) : this.hjg(0)
    }
    hjg(i) {
        0 === i && 0 !== this.rjg.Roll ? (this.rjg.Roll = 0, this.ojg = !0) : .01 < Math.abs(this.rjg.Roll - i) && (this.rjg.Roll = i, this.ojg = !0)
    }
    ajg(i) {
        let t = 0;
        t = this.Pe.InFight && !this.njg ? 0 : ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw, this.ijg.Update(i, t) && (i = this.ijg.CurValue * this.zHg, this.rjg.Pitch !== i) && (this.rjg.Pitch = i, this.ojg = !0)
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
    sjg() {
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy;
        if (t)
            if (this.tjg) {
                var s = t.Z - this.ejg;
                this.ejg = t.Z;
                let i = 0;
                1 < s ? i = 1 : s < -1 && (i = -1), this.BGg !== i && (1 === (this.BGg = i) ? (this.StopTweenAnim(33), this.PlayTweenAnim(32)) : -1 === i ? (this.StopTweenAnim(32), this.PlayTweenAnim(33)) : (this.StopTweenAnim(32), this.StopTweenAnim(33), this.PlayTweenAnim(31)))
            } else this.ejg = t.Z, this.tjg = !0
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
    G$g(i = !1) {
        this.O$g ? (this.StopTweenAnim(50), this.PlayTweenAnim(49)) : i || (this.StopTweenAnim(49), this.PlayTweenAnim(50))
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
        this.eUg && (i = ControllerHolder_1.ControllerHolder.CameraController.CameraRotator.Yaw % this.DGg / this.DGg, Math.abs(this.Ijg - i) < .001 || (this.Ijg = i, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "[AiMiSiHud]NameSliderX", ["", i]), this.wGg.SetCustomMaterialScalarParameter(this.kGg, i), this.PGg.SetCustomMaterialScalarParameter(this.kGg, -i), this.AGg.SetCustomMaterialScalarParameter(this.kGg, i)))
    }
    GGg() {
        var i = Math.round(this.ejg) % this.UGg / this.UGg;
        Math.abs(this.Tjg - i) < .001 || (this.Tjg = i, this.LGg.SetCustomMaterialScalarParameter(this.qGg, i))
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