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
        super(), this.Gha = void 0, this.GLf = !1, this.Dxg = !1, this.rkg = !1, this.yOg = !1, this.NTt = () => {}, this.NLf = 0, this.FLf = 7, this.gae = 1, this.mC = 0, this.ItemWorldTrans = Transform_1.Transform.Create(), this.TempWorldPos = Vector_1.Vector.Create(), this.VLf = void 0, this.Delegate = void 0, this.rPe = void 0, this._Ke = !1, this.f9g = void 0, this.g9g = void 0, this.iKu = void 0, this.Igo = new UE.Vector2D, this.l$t = new UE.Vector2D, this.BUf = 1, this.kUf = 1, this.NRm = 0, this.U$o = 0, this.z$f = void 0, this.$pt = void 0, this.pDg = new Map, this.Wpu = (t, i) => {
            "Change" === t && "Change" === i && this.IDg()
        }, this.JTt = t => {
            var i = this.pDg.get(t);
            i && (i(), this.pDg.delete(t))
        }, this.OnToggle = t => {
            this.rkg && this.NTt?.(this)
        }, this.HLf = t => {
            var i, s, e;
            this.RootItem && (i = this.f9g ? this.f9g.GetFloatValue(t) : t, s = this.g9g ? this.g9g.GetFloatValue(t) : t, e = this.iKu ? this.iKu.GetFloatValue(t) : t, i = this.Igo.X + (this.l$t.X - this.Igo.X) * i, s = this.Igo.Y + (this.l$t.Y - this.Igo.Y) * s, this.RootItem.SetAnchorOffset(new UE.Vector2D(i, s)), i = this.BUf + (this.kUf - this.BUf) * e, this.RootItem.SetUIRelativeScale3D(new UE.Vector(i, i, 1)), this.gae = i, s = this.NRm + (this.U$o - this.NRm) * t, e = new UE.Rotator(0, s, 0), this.RootItem.SetUIRelativeRotation(e), this.mC = s)
        }, this.jLf = () => {
            this._Ke = !1, this.VLf?.()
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
        var t = [this.C9g(), this.p9g(), this.v9g()];
        await Promise.all(t), this.z$f = new GuessJokerCardBackItem_1.GuessJokerCardBackItem, await this.z$f.CreateByActorAsync(this.GetItem(3).GetOwner()), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$pt.BindSequenceCloseEvent(this.JTt), this.RootActor.OnSequencePlayEvent.Bind(this.Wpu)
    }
    OnStart() {
        this.Delegate = (0, puerts_1.toManualReleaseDelegate)(this.HLf), this.GetItem(10).SetUIActive(!1), this.GetItem(11).SetUIActive(!1), this.GetExtendToggle(0)?.SetSelfInteractive(!1)
    }
    OnBeforeShow() {
        var t;
        this.Gha && (this.RefreshCardItem(), t = this.Gha.GetBelongPlayerType(), this.CardFlip(1 !== t, !1))
    }
    OnBeforeDestroy() {
        this.Gha = void 0, this.Delegate && ((0, puerts_1.releaseManualReleaseDelegate)(this.HLf), this.Delegate = void 0), this.StopMove(), this.f9g = void 0, this.g9g = void 0, this.iKu = void 0, this.GetItem(10).SetUIActive(!1), this.GetItem(11).SetUIActive(!1), this.$pt?.Clear(), this.$pt = void 0
    }
    RefreshCardItem() {
        var t;
        this.Gha && (t = this.Gha.Value, this.Gha.IsBlank() ? this.IDg() : (this.Gha.IsJoker() ? (this.GetText(2).SetText(""), this.GetText(5).SetText("")) : (this.GetText(2).SetText("" + t), this.GetText(5).SetText("" + t)), this.SetTextureByPath(this.Gha.TexturePath, this.GetTexture(1))), this.GetItem(7).SetUIActive(this.Gha.IsBlank()))
    }
    IDg() {
        var t;
        this.Gha && this.Gha.IsBlank() && (t = this.Gha.Value, this.Gha.HasChanged() && !this.Gha.IsChangedToJoker() ? (this.GetText(9).SetText("" + t), this.GetText(5).SetText("" + t)) : (this.GetText(9).SetText(""), this.GetText(5).SetText("")), this.GetText(2).SetText(""), this.SetTextureByPath(this.Gha.TexturePath, this.GetTexture(1)))
    }
    RefreshCardChangeTexture() {
        this.Gha && this.Gha.IsBlank() && this.SetTextureByPath(this.Gha.TexturePath, this.GetTexture(13))
    }
    J$f(t) {
        this.GLf = t, this.GetItem(3).SetUIActive(!this.GLf && !ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsShowAiCards), this.GetItem(4).SetUIActive(this.GLf || ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsShowAiCards)
    }
    BindClickCallback(t) {
        this.NTt = t
    }
    ToggleStateChange(t) {
        this.GetExtendToggle(0)?.SetToggleState(t ? 1 : 0, !1), this.GetExtendToggle(0)?.SetSelfInteractive(!t)
    }
    SetToggleState(t) {
        this.GetExtendToggle(0)?.SetToggleState(t ? 1 : 0, !1)
    }
    CardFlip(t, i = !0) {
        i && t !== this.GLf ? this.PlayCardSequence(t ? "BackToFront" : "FrontToBack", () => {
            this.J$f(t)
        }) : this.J$f(t)
    }
    CardUp(t, i) {
        var s = (0, GuessJokerDefine_1.getCardPositionConfig)(this.FLf),
            e = this.GetCurrentPosition(),
            e = new Vector2D_1.Vector2D(e.X, e.Y + (t ? s.UpOffset : -s.UpOffset)),
            s = (t && AudioSystem_1.AudioSystem.PostEvent("play_ui_springfestival_ghostcard_card_friction"), GuessJokerUtils_1.GuessJokerUtils.GetJokerParamConfig("GuessJokerUpCardTime"));
        this.SmoothMoveTo(e, i, void 0, void 0, s)
    }
    SetDark(t) {
        t ? this.PlayCardSequence("CardDark") : this.PlayCardSequence("CardBright")
    }
    SetClickEnable(t) {
        this.rkg = t, this.GetExtendToggle(0)?.SetToggleState(t ? this.Dxg ? 1 : 0 : 2, !1), this.GetExtendToggle(0)?.SetSelfInteractive(t)
    }
    SetChooseCardItem(t) {
        t ? this.PlayCardSequence("Sle") : this.PlayCardSequence("Unsle")
    }
    SetSelectCardItem(t) {
        this.PlayCardSequence("Press", t)
    }
    SetCheckCardItem(t) {
        this.GLf ? this.GetItem(12).SetUIActive(t) : Log_1.Log.CheckError() && Log_1.Log.Error("GuessJokerCard", 78, "只有ai能使用SetCheckCardItem")
    }
    PlayCardSequence(t, i) {
        this.$pt?.PlaySequencePurely(t), i && this.pDg.set(t, i)
    }
    SetBlankCardDisable() {
        this.GetTexture(14).SetUIActive(!0), this.SetAlpha(GuessJokerDefine_1.GUESS_JOKER_CARD_DISABLE_ALPHA)
    }
    UpdateCardData(t) {
        this.Gha = t
    }
    SetUiParent(t) {
        this.TempWorldPos.FromUeVector(this.RootItem.D_K2_GetComponentLocation()), this.ItemWorldTrans.FromUeTransform(t.K2_GetComponentToWorld()), this.ItemWorldTrans.InverseTransformPosition(this.TempWorldPos, this.TempWorldPos), this.GetOriginalItem().SetUIParent(t), this.ParentUiItem = t, this.RootItem.SetUIRelativeLocation(this.TempWorldPos.ToUeVectorOld())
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
        this._Ke && this.StopMove(), this.VLf = i, this._Ke = !0;
        var i = this.GetCurrentPosition(),
            t = t.ToUeVector2D(),
            r = this.gae,
            s = s ?? r,
            a = this.mC,
            e = e ?? a;
        Math.abs(i.X - t.X) < .01 && Math.abs(i.Y - t.Y) < .01 && r === s && Math.abs(a - e) < .01 ? this.jLf() : (this.Igo.X = i.X, this.Igo.Y = i.Y, this.l$t.X = t.X, this.l$t.Y = t.Y, this.BUf = r, this.kUf = s, this.NRm = a, this.U$o = e, this.rPe = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.Delegate, 0, 1, h / 1e3, 0), this.rPe ? this.rPe.OnCompleteCallBack.Bind(this.jLf) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("GuessJokerCard", 78, "SmoothMoveTo: MoveTween 创建失败，直接完成"), this.jLf()))
    }
    StopMove() {
        this.rPe && (this.rPe.Kill(), this.rPe.OnCompleteCallBack.Unbind(), this.rPe = void 0), this._Ke = !1, this.VLf?.(), this.VLf = void 0
    }
    GetCurrentPosition() {
        return this.RootItem ? this.RootItem.GetAnchorOffset() : new UE.Vector2D(0, 0)
    }
    async C9g() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_MoveX"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.f9g = await t.Promise
    }
    async p9g() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_MoveY"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.g9g = await t.Promise
    }
    async v9g() {
        var t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("Curve_Scale"),
            t = new LoadAsyncPromise_1.LoadAsyncPromise(t, UE.CurveFloat, 102);
        this.iKu = await t.Promise
    }
    SetChoose(t, i) {
        this.Dxg !== t && (this.Dxg = t, i && this.SetChooseCardItem(t), t ? this.ToggleStateChange(!0) : this.ToggleStateChange(!1))
    }
    GetChoose() {
        return this.Dxg
    }
    GetPositionType() {
        return this.FLf
    }
    SetPositionType(t) {
        this.FLf = t
    }
    SetIndexInPanel(t) {
        this.NLf = 100 * this.FLf + t
    }
    SetHierarchyIndex(t) {
        var i = this.GetOriginalItem() ?? this.RootItem;
        i && i.SetHierarchyIndex(t)
    }
    GetGlobalIndex() {
        return this.NLf
    }
    SetChecking() {
        this.yOg = !0
    }
    ClearCheckingSign() {
        this.yOg && (this.yOg = !1, this.PlayCardSequence("EvilPressUnsle"))
    }
}
exports.GuessJokerCardItem = GuessJokerCardItem;
//# sourceMappingURL=GuessJokerCardItem.js.map