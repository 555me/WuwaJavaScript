"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PrizeDrawingTearCoverItem = exports.PrizeDrawingTearCoverItemBase = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer"),
    PrizeDrawingTearItem_1 = require("./PrizeDrawingTearItem"),
    shineDissolve = [.2, .3, .4, .5, 1],
    glowMaskOffsetV = [-2.5, -2, -1.5, -1.3, -.6],
    glowAlpha = [1, .9, .7, .5, .25],
    GLOW_MASK_UV_NAME = new UE.FName("MaskUV"),
    DEFAULT_GLOW_MASK_UV_OFFSET = -4,
    AUDIO_TEAR_FIRST = "play_ui_prizedrawing_ticket_tear_new_click",
    AUDIO_TEAR_AGAIN = "play_ui_prizedrawing_ticket_tear_torn_click",
    AUDIO_TEAR_BACK = "play_ui_prizedrawing_ticket_tear_back",
    AUDIO_TEAR_LOOP = "play_ui_prizedrawing_ticket_bigprize_light_loop",
    AUDIO_TEAR_LOOP_STOP = "stop_ui_prizedrawing_ticket_bigprize_light_loop",
    AUDIO_TEAR_OPEN = "play_ui_prizedrawing_ticket_bigprize_light_finish",
    AUDIO_TEAR_OPEN_MINOR = "play_ui_prizedrawing_ticket_normalprize_light_finish",
    AUDIO_TEAR_START = "play_ui_prizedrawing_ticket_bigprize_light_start",
    AUDIO_RTPC_TEAR = "sys_game_prizedrawing_ticket_torn",
    AUDIO_FADE_OUT_TIME = 1e3,
    DRAG_START_DISTANCE = .1;
class PrizeDrawingTearCoverItemBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.TearItem = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    AttachTearItemToContent(i) {
        this.TearItem && this.TearItem.Destroy(), (this.TearItem = i).GetRootItem().K2_AttachTo(this.GetItem(0))
    }
    GetTearItem() {
        return this.TearItem
    }
}
class PrizeDrawingTearCoverItem extends(exports.PrizeDrawingTearCoverItemBase = PrizeDrawingTearCoverItemBase) {
    constructor() {
        super(...arguments), this.a7d = [], this.N2m = [], this.h7d = 0, this.l7d = !1, this.OpenedCallback = void 0, this.VAm = new UE.LinearColor(1, 5, 0, 0), this.V2m = [], this.j2m = [], this.H2m = -1, this.dOm = 0, this.mOm = 0, this.fOm = !1, this.gOm = void 0, this.jAm = void 0, this.$2m = void 0, this.HAm = void 0, this.$Am = void 0, this.WAm = void 0, this.Tkm = void 0, this.bkm = void 0, this.Rkm = void 0, this.wkm = void 0, this.Lkm = void 0, this.SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UINiagara],
            [3, UE.UINiagara],
            [4, UE.UITexture],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UINiagara],
            [11, UE.UITexture],
            [12, UE.UINiagara],
            [13, UE.UINiagara],
            [14, UE.UIItem],
            [15, UE.UIItem]
        ]
    }
    OnStart() {
        this.jAm = this.GetItem(1), this.$2m = this.GetItem(5);
        var t = this.jAm.GetAttachUIChildren();
        for (let i = 0; i < t.Num(); i++) this.a7d?.push(t.Get(i));
        var s = this.$2m.GetAttachUIChildren();
        for (let i = 0; i < s.Num(); i++) this.N2m?.push(s.Get(i));
        this.V2m.push(this.GetItem(6), this.GetItem(7), this.GetItem(8), this.GetItem(9)), this.V2m.forEach(i => {
            this.j2m.push(new LevelSequencePlayer_1.LevelSequencePlayer(i))
        }), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Pkm()
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.j2m.forEach(i => {
            i.Clear()
        }), void 0 !== this.gOm && AudioSystem_1.AudioSystem.ExecuteAction(this.gOm, 0)
    }
    OnTick(t) {
        if (!this.l7d) {
            t > DRAG_START_DISTANCE && !this.fOm && (this.fOm = !0, this.COm());
            var s = 1 / this.a7d.length,
                e = Math.abs(t % s) / s;
            let i = Math.floor(t / s);
            (i = i < 0 ? 0 : i) >= this.a7d.length ? (this.PlayRevelAnimation(), this.Open(!0)) : (this.h7d !== i && (i > this.dOm ? (this.dOm = i, AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_FIRST)) : i < this.h7d ? AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_BACK) : AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_AGAIN), this.m7d(i)), (s = i - 1) > this.H2m && (this.W2m(s), this.j2m[s].PlaySequencePurely("Emoji")), -1 == s && this.W2m(-1), s = MathUtils_1.MathUtils.Lerp(shineDissolve[i - 1] ?? 0, shineDissolve[i], e), this.HAm?.SetNiagaraVarFloat("Dissolve", s), this.Tkm?.SetNiagaraVarFloat("Dissolve", s), this.VAm.A = MathUtils_1.MathUtils.Lerp(glowMaskOffsetV[i - 1] ?? DEFAULT_GLOW_MASK_UV_OFFSET, glowMaskOffsetV[i], e), this.$Am?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.VAm), this.Rkm?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.VAm), s = MathUtils_1.MathUtils.Lerp(glowAlpha[i - 1] ?? 0, glowAlpha[i], e), this.$Am?.SetAlpha(s), this.Rkm?.SetAlpha(s), AudioSystem_1.AudioSystem.SetRtpcValue(AUDIO_RTPC_TEAR, 100 * t))
        }
    }
    IsUnOpened() {
        return !this.l7d
    }
    m7d(i) {
        this.a7d[this.h7d]?.SetUIActive(!1), this.a7d[i]?.SetUIActive(!0), this.N2m[this.h7d]?.SetUIActive(!1), this.N2m[i]?.SetUIActive(!0), this.h7d = i
    }
    W2m(i) {
        this.V2m[this.H2m]?.SetUIActive(!1), this.V2m[i]?.SetUIActive(!0), this.H2m = i
    }
    SetTearShadowActive(i) {
        this.$2m?.SetUIActive(i)
    }
    Open(i) {
        if (this.l7d = !0, this.jAm?.SetUIActive(!1), this.$2m?.SetUIActive(!1), this.W2m(-1), this.OnOpened(), i) switch (0 !== this.mOm && (void 0 !== this.gOm && (AudioSystem_1.AudioSystem.ExecuteAction(this.gOm, 0), this.gOm = void 0), AudioSystem_1.AudioSystem.SetRtpcValue(AUDIO_RTPC_TEAR, 0), AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_LOOP_STOP)), this.mOm) {
            case 2:
                AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_OPEN);
                break;
            case 1:
                AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_OPEN_MINOR);
                break;
            case 0:
                AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_FIRST)
        }
    }
    PlayRevelAnimation() {
        this.TearItem?.PlayRevelAnimation()
    }
    COm() {
        2 === this.mOm ? this.WAm?.SetUIActive(!0) : 1 === this.mOm && this.bkm?.SetUIActive(!0), 0 !== this.mOm && AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_START)
    }
    OnStartDragging() {
        0 !== this.mOm && (this.gOm = AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_LOOP))
    }
    OnStopDragging() {
        0 !== this.mOm && (void 0 !== this.gOm && (AudioSystem_1.AudioSystem.ExecuteAction(this.gOm, 0, {
            TransitionDuration: AUDIO_FADE_OUT_TIME
        }), this.gOm = void 0), AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_LOOP_STOP))
    }
    OnOpened() {
        this.OpenedCallback?.()
    }
    Reset() {
        this.l7d = !1, this.jAm.SetUIActive(!0), this.m7d(0), this.HAm?.SetNiagaraVarFloat("Dissolve", 0), this.Tkm?.SetNiagaraVarFloat("Dissolve", 0), this.VAm.A = DEFAULT_GLOW_MASK_UV_OFFSET, this.$Am?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.VAm), this.Rkm?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.VAm), this.$Am?.SetAlpha(0), this.Rkm?.SetAlpha(0), this.WAm?.SetUIActive(!1), this.bkm?.SetUIActive(!1), this.dOm = 0, this.fOm = !1
    }
    RefreshEffectVisible(i) {
        this.mOm = i, this.$2m.SetUIActive(0 === i), this.wkm?.SetUIActive(2 === i), this.wkm?.SetAlpha(2 === i ? 1 : 0), this.Lkm?.SetUIActive(1 === i), this.Lkm?.SetAlpha(1 === i ? 1 : 0)
    }
    async CreateTearItem(i, t) {
        let s = void 0;
        switch (this.TearItem = void 0, t) {
            case 0:
                this.TearItem = new PrizeDrawingTearItem_1.PrizeDrawingTearItemSingle, s = "UiItem_PrizeTearItemA";
                break;
            case 2:
                this.TearItem = new PrizeDrawingTearItem_1.PrizeDrawingTearItemDouble, s = "UiItem_PrizeTearItemB";
                break;
            case 3:
                this.TearItem = new PrizeDrawingTearItem_1.PrizeDrawingTearItemSingle, s = "UiItem_PrizeTearItemC";
                break;
            case 1:
                this.TearItem = new PrizeDrawingTearItem_1.PrizeDrawingTearItemSingle, s = "UiItem_PrizeTearItemB02"
        }
        this.TearItem.SetRewardList(i), await this.TearItem.CreateThenShowByResourceIdAsync(s, this.GetItem(0))
    }
    GetFxControl() {
        return this.wkm
    }
    GetFxControlMinor() {
        return this.Lkm
    }
    Pkm() {
        this.HAm = this.GetUiNiagara(3), this.$Am = this.GetTexture(4), this.WAm = this.GetUiNiagara(2), this.Tkm = this.GetUiNiagara(13), this.bkm = this.GetUiNiagara(12), this.Rkm = this.GetTexture(11), this.wkm = this.GetItem(14), this.Lkm = this.GetItem(15), this.HAm?.SetUIActive(!0), this.$Am?.SetUIActive(!0), this.WAm?.SetUIActive(!1), this.Tkm?.SetUIActive(!0), this.bkm?.SetUIActive(!1), this.Rkm?.SetUIActive(!0), this.wkm?.SetUIActive(!1), this.Lkm?.SetUIActive(!1)
    }
}
exports.PrizeDrawingTearCoverItem = PrizeDrawingTearCoverItem;
//# sourceMappingURL=PrizeDrawingTearCoverItem.js.map