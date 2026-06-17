"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerCardItem = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Transform_1 = require("../../../../../../Core/Utils/Math/Transform"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LoadAsyncPromise_1 = require("../../../../UiComponent/LoadAsyncPromise"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils"),
    GuessJokerCardBackItem_1 = require("./GuessJokerCardBackItem");
class GuessJokerCardItem extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.Gha = void 0, this.FLf = !1, this.bxg = !1, this._kg = !1, this.ZOg = !1, this.NTt =
        () => {}, this.VLf = 0, this.NLf = 7, this.gae = 1, this.mC = 0, this.ItemWorldTrans = Transform_1
            .Transform.Create(), this.TempWorldPos = Vector_1.Vector.Create(), this.HLf = void 0, this
            .Delegate = void 0, this.rPe = void 0, this._Ke = !1, this.qXg = void 0, this.OXg = void 0, this
            .iKu = void 0, this.Igo = new UE.Vector2D, this.l$t = new UE.Vector2D, this.kUf = 1, this.qUf = 1,
            this.NRm = 0, this.U$o = 0, this.J$f = void 0, this.$pt = void 0, this.IDg = new Map, this.Wpu = (t,
                i) => {
                "Change" === t && "Change" === i && this.PDg()
            }, this.JTt = t => {
                var i = this.IDg.get(t);
                i && (i(), this.IDg.delete(t))
            }, this.OnToggle = t => {
                this._kg && this.NTt?.(this)
            }, this.jLf = t => {
                var i, s, e;
                this.RootItem && (i = this.qXg ? this.qXg.GetFloatValue(t) : t, s = this.OXg ? this.OXg
                    .GetFloatValue(t) : t, e = this.iKu ? this.iKu.GetFloatValue(t) : t, i = this.Igo.X + (
                        this.l$t.X - this.Igo.X) * i, s = this.Igo.Y + (this.l$t.Y - this.Igo.Y) * s, this
                    .RootItem.SetAnchorOffset(new UE.Vector2D(i, s)), i = this.kUf + (this.qUf - this.kUf) *
                    e, this.RootItem.SetUIRelativeScale3D(new UE.Vector(i, i, 1)), this.gae = i, s = this
                    .NRm + (this.U$o - this.NRm) * t, e = new UE.Rotator(0, s, 0), this.RootItem
                    .SetUIRelativeRotation(e), this.mC = s)
            }, this.$Lf = () => {
                this._Ke = !1, this.HLf?.()
            }, this.Gha = t
    }
    get Data() {
        if (this.Gha) return this.Gha;
        Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "CardData is undefined")
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [13, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UISprite],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [14, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this.OnToggle]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [this.GXg(), this.FXg(), this.NXg()];
        await Promise.all(t), this.J$f = new GuessJokerCardBackItem_1.GuessJokerCardBackItem, await this.J$f
            .CreateByActorAsync(this.GetItem(3)
                .GetOwner()), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt
            .BindSequenceCloseEvent(this.JTt), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnStart() {
        this.Delegate = (0, puerts_1.toManualReleaseDelegate)(this.jLf), this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1), this.GetExtendToggle(0)
            ?.SetSelfInteractive(!1)
    }
    OnBeforeShow() {
        var t;
        this.Gha && (this.RefreshCardItem(), t = this.Gha.GetBelongPlayerType(), this.CardFlip(1 !== t, !1))
    }
    OnBeforeDestroy() {
        this.Gha = void 0, this.Delegate && ((0, puerts_1.releaseManualReleaseDelegate)(this.jLf), this
                .Delegate = void 0), this.StopMove(), this.qXg = void 0, this.OXg = void 0, this.iKu = void 0,
            this.GetItem(10)
            .SetUIActive(!1), this.GetItem(11)
            .SetUIActive(!1), this.$pt?.Clear(), this.$pt = void 0
    }
    RefreshCardItem() {
        var t;
        this.Gha && (t = this.Gha.Value, this.Gha.IsBlank() ? this.PDg() : (this.Gha.IsJoker() ? (this.GetText(
                    2)
                .SetText(""), this.GetText(5)
                .SetText("")) : (this.GetText(2)
                .SetText("" + t), this.GetText(5)
                .SetText("" + t)), this.SetTextureByPath(this.Gha.TexturePath, this.GetTexture(1))), this
            .GetItem(7)
            .SetUIActive(this.Gha.IsBlank()))
    }
    PDg() {
        var t;
        this.Gha && this.Gha.IsBlank() && (t = this.Gha.Value, this.Gha.HasChanged() && !this.Gha
            .IsChangedToJoker() ? (this.GetText(9)
                .SetText("" + t), this.GetText(5)
                .SetText("" + t)) : (this.GetText(9)
                .SetText(""), this.GetText(5)
                .SetText("")), this.GetText(2)
            .SetText(""), this.SetTextureByPath(this.Gha.TexturePath, this.GetTexture(1)))
    }
    RefreshCardChangeTexture() {
        this.Gha && this.Gha.IsBlank() && this.SetTextureByPath(this.Gha.TexturePath, this.GetTexture(13))
    }
    Z$f(t) {
        this.FLf = t, this.GetItem(3)
            .SetUIActive(!this.FLf && !ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsShowAiCards), this
            .GetItem(4)
            .SetUIActive(this.FLf || ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsShowAiCards)
    }
    BindClickCallback(t) {
        this.NTt = t
    }
    ToggleStateChange(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t ? 1 : 0, !1), this.GetExtendToggle(0)
            ?.SetSelfInteractive(!t)
    }
    SetToggleState(t) {
        this.GetExtendToggle(0)
            ?.SetToggleState(t ? 1 : 0, !1)
    }
    CardFlip(t, i = !0) {
        i && t !== this.FLf ? this.PlayCardSequence(t ? "BackToFront" : "FrontToBack", () => {
            this.Z$f(t)
        }) : this.Z$f(t)
    }
    CardUp(t, i) {
        var s = (0, GuessJokerDefine_1.getCardPositionConfig)(this.NLf),
            e = this.GetCurrentPosition(),
            e = new Vector2D_1.Vector2D(e.X, e.Y + (t ? s.UpOffset : -s.UpOffset)),
            s = (t && AudioSystem_1.AudioSystem.PostEvent("play_ui_springfestival_ghostcard_card_friction"),
                GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerUpCardTime"));
        this.SmoothMoveTo(e, i, void 0, void 0, s)
    }
    SetDark(t) {
        t ? this.PlayCardSequence("CardDark") : this.PlayCardSequence("CardBright")
    }
    SetClickEnable(t) {
        this._kg = t, this.GetExtendToggle(0)
            ?.SetToggleState(t ? this.bxg ? 1 : 0 : 2, !1), this.GetExtendToggle(0)
            ?.SetSelfInteractive(t)
    }
    SetChooseCardItem(t) {
        t ? this.PlayCardSequence("Sle") : this.PlayCardSequence("Unsle")
    }
    SetSelectCardItem(t) {
        this.PlayCardSequence("Press", t)
    }
    SetCheckCardItem(t) {
        this.FLf ? this.GetItem(12)
            .SetUIActive(t) : Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78,
                "只有ai能使用SetCheckCardItem")
    }
    PlayCardSequence(t, i) {
        this.$pt?.PlaySequencePurely(t), i && this.IDg.set(t, i)
    }
    SetBlankCardDisable() {
        this.GetTexture(14)
            .SetUIActive(!0), this.SetAlpha(GuessJokerDefine_1.GUESS_JOKER_CARD_DISABLE_ALPHA)
    }
    UpdateCardData(t) {
        this.Gha = t
    }
    SetUiParent(t) {
        this.TempWorldPos.FromUeVector(this.RootItem.D_K2_GetComponentLocation()), this.ItemWorldTrans
            .FromUeTransform(t.K2_GetComponentToWorld()), this.ItemWorldTrans.InverseTransformPosition(this
                .TempWorldPos, this.TempWorldPos), this.GetOriginalItem()
            .SetUIParent(t), this.ParentUiItem = t, this.RootItem.SetUIRelativeLocation(this.TempWorldPos
                .ToUeVectorOld())
    }
    SetPosition(t) {
        this.RootItem && this.RootItem.SetAnchorOffset(t.ToUeVector2D())
    }
    SetSize(t) {
        this.RootItem && (this.RootItem.SetUIRelativeScale3D(new UE.Vector(t, t, 1)), this.gae = t)
    }
    SetRotation(t) {
        var i;
        this.RootItem && (i = new UE.Rotator(0, t, 0), this.RootItem.SetUIRelativeRotation(i), this.mC = t)
    }
    SetAlpha(t) {
        this.RootItem && this.RootItem.SetUIItemAlpha(t)
    }
    SmoothMoveTo(t, i, s, e, h = GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerMoveCardTime")) {
        this._Ke && this.StopMove(), this.HLf = i, this._Ke = !0;
        var i = this.GetCurrentPosition(),
            t = t.ToUeVector2D(),
            r = this.gae,
            s = s ?? r,
            a = this.mC,
            e = e ?? a;
        Math.abs(i.X - t.X) < .01 && Math.abs(i.Y - t.Y) < .01 && r === s && Math.abs(a - e) < .01 ? this
        .$Lf() : (this.Igo.X = i.X, this.Igo.Y = i.Y, this.l$t.X = t.X, this.l$t.Y = t.Y, this.kUf = r, this
                .qUf = s, this.NRm = a, this.U$o = e, this.rPe = UE.LTweenBPLibrary.FloatTo(GlobalData_1
                    .GlobalData.World, this.Delegate, 0, 1, h / 1e3, 0), this.rPe ? this.rPe.OnCompleteCallBack
                .Bind(this.$Lf) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78,
                    "SmoothMoveTo: MoveTween 创建失败，直接完成"), this.$Lf()))
    }
    StopMove() {
        this.rPe && (this.rPe.Kill(), this.rPe.OnCompleteCallBack.Unbind(), this.rPe = void 0), this._Ke = !1,
            this.HLf?.(), this.HLf = void 0
    }
    GetCurrentPosition() {
        return this.RootItem ? this.RootItem.GetAnchorOffset() : new UE.Vector2D(0, 0)
    }
    async GXg() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_MoveX"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.qXg = await t.Promise
    }
    async FXg() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_MoveY"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.OXg = await t.Promise
    }
    async NXg() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_Scale"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.iKu = await t.Promise
    }
    SetChoose(t, i) {
        this.bxg !== t && (this.bxg = t, i && this.SetChooseCardItem(t), t ? this.ToggleStateChange(!0) : this
            .ToggleStateChange(!1))
    }
    GetChoose() {
        return this.bxg
    }
    GetPositionType() {
        return this.NLf
    }
    SetPositionType(t) {
        this.NLf = t
    }
    SetIndexInPanel(t) {
        this.VLf = 100 * this.NLf + t
    }
    SetHierarchyIndex(t) {
        var i = this.GetOriginalItem() ?? this.RootItem;
        i && i.SetHierarchyIndex(t)
    }
    GetGlobalIndex() {
        return this.VLf
    }
    SetChecking() {
        this.ZOg = !0
    }
    ClearCheckingSign() {
        this.ZOg && (this.ZOg = !1, this.PlayCardSequence("EvilPressUnsle"))
    }
}
exports.GuessJokerCardItem = GuessJokerCardItem;
//# sourceMappingURL=GuessJokerCardItem.js.map
