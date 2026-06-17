"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KingShipCardItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../Core/Common/Info"),
    Log_1 = require("../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../Core/Define/ConfigCommon/CommonParamById"),
    SpeakerById_1 = require("../../../Core/Define/ConfigQuery/SpeakerById"),
    ResourceSystem_1 = require("../../../Core/Resource/ResourceSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    PublicUtil_1 = require("../../Common/PublicUtil"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../Common/LevelSequencePlayer"),
    MATERIAL_LAYA = -.001,
    MATERIAL_LAYB = .0025,
    MATERIAL_LAYC = .0075,
    MATERIAL_LAYD = .01,
    MATERIAL_LAYG = -.01,
    CLICK_AUDIO_EVENT = "play_ui_com_slider_tick";
class KingShipCardItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Gco = Rotator_1.Rotator.Create(), this.UFu = Rotator_1.Rotator.Create(), this
            .JSu = Vector_1.Vector.Create(), this.ZSu = Vector_1.Vector.Create(), this.dWc = Vector_1.Vector
            .Create(), this.eUo = 1, this.tUo = 1, this.rUo = 0, this.eMu = 0, this.tMu = 0, this.iMu = 0, this
            .DFu = 0, this.rMu = void 0, this.qZc = void 0, this.YGl = void 0, this.L8e = void 0, this.oMu =
            void 0, this.nMu = void 0, this.sMu = void 0, this.L$c = void 0, this.A$c = void 0, this.mWc =
            void 0, this.fWc = void 0, this.gWc = void 0, this.P$c = void 0, this.D$c = void 0, this.x$c =
            void 0, this.fQc = void 0, this.PYc = void 0, this.DYc = void 0, this.GZc = void 0, this.dUo = 0,
            this.aMu = 0, this.RightEnd = !1, this.LeftEnd = !1, this.OnPostionMaxCallBack = void 0, this
            .OnClearPostionMax = void 0, this.ContentItem = void 0, this.SPe = void 0, this.B$c = 0, this.k$c =
            new UE.FName("OffsetX"), this.O$c = new UE.FName("OffsetY"), this.OnCallBackDropSequence = void 0,
            this.JXc = !1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [18, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UISprite],
            [12, UE.UIText],
            [13, UE.UITexture],
            [14, UE.UITexture],
            [15, UE.UITexture],
            [16, UE.UITexture],
            [20, UE.UITexture],
            [17, UE.UITexture],
            [21, UE.UITexture],
            [19, UE.UIItem],
            [22, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReginsCard_RotatorA");
        const s = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveVector, t => {
            this.L$c = t, s.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(s);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReignsCardMouseMoveCurve");
        const h = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            this.sMu = t, h.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(h);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReginsCard_Offset");
        const e = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            this.A$c = t, e.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(e);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReginsSelect_Alpha");
        const o = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            this.fWc = t, o.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(o);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReginsSelect_OffsetA");
        const r = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            this.mWc = t, r.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(r);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReginsSelect_OffsetB");
        const a = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            this.gWc = t, a.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(a);
        i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("ReginsCard_YAxial");
        const _ = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.CurveFloat, t => {
            this.tMu = t?.GetFloatValue(0) ?? 10, _.SetResult(void 0)
        }, 100, this.MemoryTag), t.push(_), await Promise.all(t)
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.SPe = void 0
    }
    OnStart() {
        this.rMu = this.GetItem(19), this.qZc = this.GetItem(18), this.rMu?.SetUIRelativeRotation(this.Gco
                .ToUeRotator()), this.YGl = this.GetItem(8), this.L8e = this.GetItem(7), this.oMu = this
            .GetTexture(5), this.nMu = this.GetTexture(4), this.P$c = this.GetTexture(16), this.D$c = this
            .GetTexture(15), this.x$c = this.GetTexture(14), this.fQc = this.GetTexture(13), this.PYc = this
            .GetTexture(20), this.DYc = this.GetTexture(17), this.GZc = this.GetTexture(21), this.GetItem(9)
            .SetUIActive(!1), this.ZSu.Y = this.oMu.RelativeLocation.Y, this.eMu = CommonParamById_1
            .configCommonParamById.GetFloatConfig("KingShipViewPortPercentage") ?? 0, this.rUo =
            CommonParamById_1.configCommonParamById.GetFloatConfig("KingShipSensitivityPitch") ?? 0, this.eUo =
            CommonParamById_1.configCommonParamById.GetFloatConfig("KingShipGamepadInputRate") ?? 0, this.tUo =
            CommonParamById_1.configCommonParamById.GetFloatConfig("KingShipMobileRotateInputRate") ?? 0, this
            .iMu = CommonParamById_1.configCommonParamById.GetFloatConfig("KingShipXLocationWhenPitch") ?? 0,
            this.DFu = CommonParamById_1.configCommonParamById.GetFloatConfig(
                "KingShipCardContentTextRotateRate") ?? 0, this.SPe = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.SPe.BindSequenceCloseEvent(t => {
                "DropL" !== t && "DropR" !== t || (this.OnCallBackDropSequence?.("DropR" === t), this.B$c++,
                        this.JXc ? this.SPe?.PlayLevelSequenceByName("FlipB") : (this.GetItem(9)
                            .SetUIActive(!1), this.GetItem(22)
                            .SetUIActive(!1), this.SPe?.PlayLevelSequenceByName("Flip")), this
                        .ClearCardItemRotation()), "ResetL" !== t && "ResetR" !== t || this
                    .ClearCardItemRotation(), this.B$c--
            })
    }
    RefreshCardItemByShowTalk(t, i) {
        this.JXc = !1, i && this.xYc(i);
        i = t ? SpeakerById_1.configSpeakerById.GetConfig(t) : void 0;
        i && (t = PublicUtil_1.PublicUtil.GetConfigTextByTable(0, i.Id) ?? "", this.GetText(2)
            ?.SetText(t), i.Title || this.GetText(3)
            ?.SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!0), t = PublicUtil_1.PublicUtil.GetConfigTextByTable(1, i.Id) ?? "", this
            .GetText(3)
            ?.SetText(t), this.GetText(0)
            .SetUIActive(!0), this.GetText(1)
            .SetUIActive(!0))
    }
    RefreshCardItemByCallCard(t) {
        this.JXc = !1, this.GetItem(9)
            .SetUIActive(!0), this.GetText(0)
            .SetUIActive(!1), this.GetText(1)
            .SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), this.GetItem(22)
            .SetUIActive(!1);
        var i = ConfigManager_1.ConfigManager.KingShipConfig.GetReignsCallCard(t);
        i && (i.CardBackground && this.xYc(i.CardBackground), this.GetText(12)
            .SetUIActive(!1), i = PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" + t +
                "_CardTitle"), this.GetText(2)
            .SetText(i), this.GetSprite(11)
            .SetUIActive(!1))
    }
    RefreshCardItemByBuffCard(t) {
        this.JXc = !0, this.GetItem(9)
            .SetUIActive(!0), this.GetText(0)
            .SetUIActive(!1), this.GetText(1)
            .SetUIActive(!1), this.GetText(3)
            ?.SetUIActive(!1), this.GetText(12)
            .SetUIActive(!0), this.GetItem(22)
            .SetUIActive(!0);
        var i, s = ConfigManager_1.ConfigManager.KingShipConfig.GetReignsCallCard(t);
        s && (s.CardBackground && this.xYc(s.CardBackground), i = PublicUtil_1.PublicUtil.GetConfigTextByKey(
                    "ReignsCard_" + t + "_CardDesc"), this.GetText(12)
                .SetText(i), i = PublicUtil_1.PublicUtil.GetConfigTextByKey("ReignsCard_" + t + "_CardTitle"),
                this.GetText(2)
                .SetText(i), this.GetSprite(11)
                .SetUIActive(!StringUtils_1.StringUtils.IsEmpty(s.CardIcon)), s.CardIcon) && this
            .SetSpriteByPath(s.CardIcon, this.GetSprite(11), !1)
    }
    xYc(t) {
        this.P$c?.SetUIActive(!1), this.D$c?.SetUIActive(!1), this.x$c?.SetUIActive(!1), this.fQc?.SetUIActive(!
                1), this.PYc?.SetUIActive(!1), this.DYc?.SetUIActive(!1), this.Ard(t)
            .finally(() => {
                this.P$c?.SetUIActive(!0), this.D$c?.SetUIActive(!0), this.x$c?.SetUIActive(!0), this.fQc
                    ?.SetUIActive(!0), this.PYc?.SetUIActive(!0), this.DYc?.SetUIActive(!0)
            })
    }
    async Ard(t) {
        var i = [],
            s = (i.push(this.SetTextureAsync(t, this.P$c)), t.replace("_A", "_B")
                .replace("_A", "_B")),
            s = (i.push(this.SetTextureAsync(s, this.D$c)), t.replace("_A", "_C")
                .replace("_A", "_C")),
            s = (i.push(this.SetTextureAsync(s, this.x$c)), t.replace("_A", "_D")
                .replace("_A", "_D")),
            s = (i.push(this.SetTextureAsync(s, this.fQc)), t.replace("_A", "_E")
                .replace("_A", "_E")),
            s = (i.push(this.SetTextureAsync(s, this.PYc)), t.replace("_A", "_F")
                .replace("_A", "_F"));
        i.push(this.SetTextureAsync(s, this.DYc)), await Promise.all(i)
    }
    SetCardItemInputPitch(t) {
        this.dUo = t
    }
    SetCardItemPitchByPercentage(t) {
        t = MathUtils_1.MathUtils.Clamp(t, -this.eMu, this.eMu);
        this.aMu = -(t / this.eMu) * this.tMu
    }
    ClearCardItemRotation() {
        this.Gco.Pitch = 0, this.Gco.Yaw = 0, this.Gco.Roll = 0, this.dUo = 0, this.aMu = 0, this.RightEnd = !1,
            this.LeftEnd = !1, this.OnClearPostionMax?.(), this.cMu(), this.dMu()
    }
    ClearTargetRotation() {
        this.aMu = 0
    }
    Update(t) {
        0 < this.B$c || !this.IsShowOrShowing || (MathUtils_1.MathUtils.IsNearlyZero(this.aMu) ? this.TUo(t) :
            this.qPr(t), this.LUo(), this.cMu(), this.dMu())
    }
    TUo(t) {
        let i = this.dUo;
        this.dUo = 0, Info_1.Info.IsInGamepad() ? i *= this.eUo : Info_1.Info.IsInTouch() && (i *= this.tUo),
            i = i * this.rUo * t, MathUtils_1.MathUtils.IsNearlyZero(i) || (this.Gco.Pitch -= i)
    }
    qPr(t) {
        var i, s, h, e, o, r;
        MathUtils_1.MathUtils.IsNearlyEqual(this.aMu, this.Gco.Pitch) || (i = Math.abs(this.Gco.Pitch - this
                .aMu), s = Math.abs(this.Gco.Pitch), h = Math.sign(this.Gco.Pitch), e = Math.abs(this.aMu),
            o = Math.sign(this.aMu), r = this.sMu?.GetFloatValue(s / e) ?? 0, 0 <= o ? s < e ? i <= r ? this
            .Gco.Pitch = this.aMu : this.Gco.Pitch += r : i <= r ? this.Gco.Pitch = this.aMu : this.Gco
            .Pitch -= (0 <= h ? 1 : -1) * r : s < e ? i <= r ? this.Gco.Pitch = this.aMu : this.Gco.Pitch -=
            r : i <= r ? this.Gco.Pitch = this.aMu : (this.Gco.Pitch += (0 <= h ? -1 : 1) * r, Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Test", 5, "targetSign < 0-计算赋值: " + this.Gco.Pitch)), this
            .aMu = 0)
    }
    LUo() {
        var t = this.Gco.Pitch,
            t = 180 < (t %= 360) ? t - 360 : t;
        t = MathUtils_1.MathUtils.Clamp(t, -this.tMu, this.tMu), this.Gco.Pitch = t
    }
    cMu() {
        var t = this.Gco.Pitch / this.tMu,
            i = this.L$c?.GetVectorValue(t);
        this.Gco.Roll = i?.X ?? 0, this.Gco.Yaw = i?.Z ?? 0, this.JSu.X = (this.A$c?.GetFloatValue(t) ?? 0) *
            this.iMu, this.qZc?.SetUIRelativeLocation(this.JSu.ToUeVectorOld()), this.rMu
            ?.SetUIRelativeRotation(this.Gco.ToUeRotator()), this.UFu.Pitch = this.Gco.Pitch * this.DFu, this
            .ContentItem?.SetUIRelativeRotation(this.UFu.ToUeRotator()), this.P$c
            ?.SetCustomMaterialScalarParameter(this.k$c, this.Gco.Pitch * MATERIAL_LAYA), this.P$c
            ?.SetCustomMaterialScalarParameter(this.O$c, this.Gco.Roll * MATERIAL_LAYA), this.D$c
            ?.SetCustomMaterialScalarParameter(this.k$c, this.Gco.Pitch * MATERIAL_LAYB), this.D$c
            ?.SetCustomMaterialScalarParameter(this.O$c, this.Gco.Roll * MATERIAL_LAYB), this.x$c
            ?.SetCustomMaterialScalarParameter(this.k$c, this.Gco.Pitch * MATERIAL_LAYC), this.x$c
            ?.SetCustomMaterialScalarParameter(this.O$c, this.Gco.Roll * MATERIAL_LAYC), this.fQc
            ?.SetCustomMaterialScalarParameter(this.k$c, this.Gco.Pitch * MATERIAL_LAYD), this.fQc
            ?.SetCustomMaterialScalarParameter(this.O$c, this.Gco.Roll * MATERIAL_LAYD), this.GZc
            ?.SetCustomMaterialScalarParameter(this.k$c, this.Gco.Pitch * MATERIAL_LAYG), this.GZc
            ?.SetCustomMaterialScalarParameter(this.O$c, this.Gco.Roll * MATERIAL_LAYG)
    }
    dMu() {
        var t, i = this.Gco.Pitch;
        Math.abs(i) < 1 ? (this.YGl?.SetUIActive(!1), this.L8e?.SetUIActive(!1)) : 0 < i ? (this.YGl
            ?.SetUIActive(!1), this.L8e?.SetUIActive(!0), t = i / this.tMu, this.ZSu.X = this.gWc
            ?.GetFloatValue(t) ?? 0, this.nMu?.SetUIRelativeLocation(this.ZSu.ToUeVectorOld()), this.L8e
            ?.SetAlpha(this.fWc?.GetFloatValue(t) ?? 0), this.dWc.X = this.mWc?.GetFloatValue(t) ?? 0, this
            .L8e?.SetUIRelativeLocation(this.dWc.ToUeVectorOld()), i >= this.tMu ? (this.LeftEnd || (this
                    .OnPostionMaxCallBack?.(!1), AudioSystem_1.AudioSystem.PostEvent(CLICK_AUDIO_EVENT)),
                this.LeftEnd = !0, this.RightEnd = !1) : (this.RightEnd = !1, this.LeftEnd = !1, this
                .OnClearPostionMax?.())) : (this.YGl?.SetUIActive(!0), this.L8e?.SetUIActive(!1), t = i /
            this.tMu, this.ZSu.X = this.gWc?.GetFloatValue(t) ?? 0, this.oMu?.SetUIRelativeLocation(this.ZSu
                .ToUeVectorOld()), this.YGl?.SetAlpha(this.fWc?.GetFloatValue(t) ?? 0), this.dWc.X = this
            .mWc?.GetFloatValue(t) ?? 0, this.YGl?.SetUIRelativeLocation(this.dWc.ToUeVectorOld()), i <= -
            this.tMu ? (this.RightEnd || (this.OnPostionMaxCallBack?.(!0), AudioSystem_1.AudioSystem
                .PostEvent(CLICK_AUDIO_EVENT)), this.RightEnd = !0, this.LeftEnd = !1) : (this.RightEnd = !
                1, this.LeftEnd = !1, this.OnClearPostionMax?.()))
    }
    SetLeftAndRight(t, i) {
        t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(t), this.GetText(0)
            .SetText(t ?? ""), t = PublicUtil_1.PublicUtil.GetFlowConfigLocalText(i);
        this.GetText(1)
            .SetText(t ?? "")
    }
    PlaySequenceByName(t) {
        this.SPe?.StopCurrentSequence(!0, !0), this.SPe?.PlayLevelSequenceByName(t), this.B$c++, this
            .LeftEnd = !1, this.RightEnd = !1
    }
    PlayReSetSequence() {
        this.YGl?.IsUIActiveSelf() ? (this.B$c++, this.SPe?.StopCurrentSequence(!0, !0), this.SPe
            ?.PlayLevelSequenceByName("ResetR")) : this.L8e?.IsUIActiveSelf() && (this.B$c++, this.SPe
            ?.StopCurrentSequence(!0, !0), this.SPe?.PlayLevelSequenceByName("ResetL"))
    }
}
exports.KingShipCardItem = KingShipCardItem;
//# sourceMappingURL=KingShipCardItem.js.map
