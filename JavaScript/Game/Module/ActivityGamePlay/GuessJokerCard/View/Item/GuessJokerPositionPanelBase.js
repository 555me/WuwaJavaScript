"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerPositionPanelBase = void 0;
const AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    GuessJokerDefine_1 = require("../../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../../GuessJokerUtils");
class GuessJokerPositionPanelBase {
    constructor(t, e) {
        this.CardItemList = [], this.QLf = new Map, this.Position = 7, this.nLf = void 0, this.Position = t, this
            .nLf = e
    }
    KLf(t) {
        this.CheckCardExist(t.Data.Id) || (t.SetPositionType(this.Position), this.CardItemList.push(t), this.QLf
            .set(t.Data.Id, t))
    }
    GetCardItemByCardId(t) {
        return this.QLf.get(t)
    }
    CheckCardExist(t) {
        return this.QLf.has(t)
    }
    InitCardByItemList(t) {
        for (const e of t) this.KLf(e);
        this.UpdateCardItemsPosition(), this.UpdateCardItemsIndexInPanel();
        for (const s of t) s.Show()
    }
    AddCardByItemList(t) {
        for (const e of t) this.KLf(e);
        this.UpdateCardItemsIndexInPanel()
    }
    RemoveCardByCardId(t) {
        var e = this.GetCardItemByCardId(t);
        if (e) return this.CardItemList.splice(this.CardItemList.indexOf(e), 1), this.QLf.delete(t), e
    }
    DealCards(a, t, h = 150) {
        if (0 === a.length) t();
        else {
            let i = 0,
                r = 0,
                o = !1;
            const n = () => {
                    o && 0 === r && t()
                },
                l = () => {
                    var t, e, s;
                    !(i >= a.length) && (t = a[i], e = (0, GuessJokerDefine_1.getCardPositionConfig)(this.Position),
                        s = UiLayer_1.UiLayer.UiRootItem.GetHeight(), s = e.PositionRate * s / 100, t.SetPosition(
                            Vector2D_1.Vector2D.Create(0, s)), t.SetSize(e.Size ?? 1), t.SetAlpha(e.Alpha ?? 1), t
                        .Show(), this.KLf(t), this.UpdateCardItemsIndexInPanel(), r++, this.AnimateCardsToPosition(
                        () => {
                            r--, n()
                        }), ++i < a.length) ? TimerSystem_1.TimerSystem.Delay(l, h): (o = !0, n())
                };
            l()
        }
    }
    AnimateCardsToPosition(e) {
        var s = this.CardItemList;
        if (0 === s.length) e?.();
        else {
            var i = GuessJokerUtils_1.GuessJokerUtils.CalculateCardLayoutInfo(s.length, this.Position);
            const h = new Array(s.length)
                .fill(!1);
            for (let t = 0; t < s.length; t++) {
                var r = s[t],
                    o = i[t],
                    a = Vector2D_1.Vector2D.Create(o.X, o.Y);
                r.SmoothMoveTo(a, () => {
                    h[t] = !0, h.every(t => t) && e?.()
                }, o.Scale, o.Rotation)
            }
        }
    }
    ShuffleCards() {
        for (let t = this.CardItemList.length - 1; 0 < t; t--) {
            var e = Math.floor(Math.random() * (t + 1));
            [this.CardItemList[t], this.CardItemList[e]] = [this.CardItemList[e], this.CardItemList[t]]
        }
        this.UpdateCardItemsIndexInPanel()
    }
    ShuffleCardsWithAnimation(o) {
        if (this.CardItemList.length <= 1) o();
        else {
            var e = (0, GuessJokerDefine_1.getCardPositionConfig)(this.Position),
                s = UiLayer_1.UiLayer.UiRootItem.GetHeight(),
                s = e.PositionRate * s / 100,
                i = Vector2D_1.Vector2D.Create(0, s);
            const a = 0 === this.CardItemList[0].Data?.GetBelongPlayerType();
            let t = 0;
            var r = () => {
                ++t === this.CardItemList.length && (this.ShuffleCards(), (ModelManager_1.ModelManager
                        .GuessJokerGamePlayModel?.GetGamePlayView())
                    ?.UpdateCardItemsHierarchyIndex(), this.CardItemList[this.CardItemList.length - 1]
                    .PlayCardSequence("CardWash", () => {
                        let t = 0;
                        var e = () => {
                            ++t === this.CardItemList.length && o()
                        };
                        for (const r of this.CardItemList) {
                            var s = GuessJokerUtils_1.GuessJokerUtils.CalculateCardLayoutInfo(this
                                    .CardItemList.length, this.Position)[this.CardItemList.indexOf(r)],
                                i = Vector2D_1.Vector2D.Create(s.X, s.Y);
                            a && r.CardFlip(!0, !0), r.SmoothMoveTo(i, e, s.Scale, s.Rotation)
                        }
                    }))
            };
            AudioSystem_1.AudioSystem.PostEvent("play_ui_springfestival_ghostcard_card_shuffle");
            for (const h of this.CardItemList) a && h.CardFlip(!1, !0), h.SmoothMoveTo(i, r, e.Size ?? 1)
        }
    }
    ShowCardPairNotice(e) {
        const s = this.CardItemList.length;
        if (0 === s) e?.();
        else {
            let t = 0;
            for (const i of this.CardItemList) i.PlayCardSequence("PairNotice", () => {
                ++t === s && e?.()
            })
        }
    }
    RemoveCards(e) {
        const s = this.CardItemList.length;
        if (0 === s) e?.();
        else {
            let t = 0;
            for (const r of this.CardItemList) r.PlayCardSequence("Dissolve", () => {
                ++t === s && e?.(), r.Destroy()
            });
            var i = [];
            for (const o of this.CardItemList) i.push(o.Data.Id);
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.RemoveCardData(i), this.CardItemList.length = 0
        }
    }
    GetCardIdList() {
        var t = [];
        for (const e of this.CardItemList) t.push(e.Data.Id);
        return t
    }
    UpdateCardItemsPosition() {
        var t = this.CardItemList.length,
            e = GuessJokerUtils_1.GuessJokerUtils.CalculateCardLayoutInfo(t, this.Position);
        for (let t = 0; t < this.CardItemList.length; t++) {
            var s = this.CardItemList[t],
                i = e[t],
                r = (s.SetAlpha(i.Alpha), Vector2D_1.Vector2D.Create(i.X, i.Y));
            s.SetPosition(r), s.SetSize(i.Scale), s.SetRotation(i.Rotation)
        }
    }
    UpdateCardItemsIndexInPanel() {
        for (let t = 0; t < this.CardItemList.length; t++) this.CardItemList[t].SetIndexInPanel(t)
    }
    SetCardsClickableExcept(t, e = 0) {
        for (const s of this.CardItemList) s.Data?.Id !== e && s.SetClickEnable(t);
        t && ControllerHolder_1.ControllerHolder.UiNavigationNewController.MarkViewHandleRefreshNavigationDirty()
    }
    SetCardsDarkExcept(t, e = []) {
        for (const s of this.CardItemList) e.includes(s.Data.Id) || s.SetDark(t)
    }
    SwapCardPositionsSilently(t, e) {
        var s, i, r = this.GetCardItemByCardId(t),
            o = this.GetCardItemByCardId(e);
        r && o && (s = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetCardDataById(e), i = ModelManager_1
            .ModelManager.GuessJokerGamePlayModel.GetCardDataById(t), s) && i && (r.UpdateCardData(s), o
            .UpdateCardData(i), this.QLf.set(e, r), this.QLf.set(t, o), this.nLf.SwapCardItemMap(t, e), r
            .RefreshCardItem(), o.RefreshCardItem())
    }
}
exports.GuessJokerPositionPanelBase = GuessJokerPositionPanelBase;
//# sourceMappingURL=GuessJokerPositionPanelBase.js.map
