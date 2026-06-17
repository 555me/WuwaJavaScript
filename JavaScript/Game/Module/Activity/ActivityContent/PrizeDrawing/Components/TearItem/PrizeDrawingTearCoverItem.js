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
        this.TearItem && this.TearItem.Destroy(), (this.TearItem = i)
            .GetRootItem()
            .K2_AttachTo(this.GetItem(0))
    }
    GetTearItem() {
        return this.TearItem
    }
}
class PrizeDrawingTearCoverItem extends(exports.PrizeDrawingTearCoverItemBase = PrizeDrawingTearCoverItemBase) {
    constructor() {
        super(...arguments), this.a7d = [], this.iqm = [], this.h7d = 0, this.l7d = !1, this.OpenedCallback =
            void 0, this.ZPm = new UE.LinearColor(1, 5, 0, 0), this.rqm = [], this.oqm = [], this.nqm = -1, this
            .RGm = 0, this.wGm = 0, this.LGm = !1, this.PGm = void 0, this.eAm = void 0, this.sqm = void 0, this
            .tAm = void 0, this.iAm = void 0, this.rAm = void 0, this.Fqm = void 0, this.Nqm = void 0, this.Vqm =
            void 0, this.jqm = void 0, this.Hqm = void 0, this.SPe = void 0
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
        this.eAm = this.GetItem(1), this.sqm = this.GetItem(5);
        var t = this.eAm.GetAttachUIChildren();
        for (let i = 0; i < t.Num(); i++) this.a7d?.push(t.Get(i));
        var s = this.sqm.GetAttachUIChildren();
        for (let i = 0; i < s.Num(); i++) this.iqm?.push(s.Get(i));
        this.rqm.push(this.GetItem(6), this.GetItem(7), this.GetItem(8), this.GetItem(9)), this.rqm.forEach(i => {
            this.oqm.push(new LevelSequencePlayer_1.LevelSequencePlayer(i))
        }), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.$qm()
    }
    OnBeforeDestroy() {
        this.SPe?.Clear(), this.oqm.forEach(i => {
            i.Clear()
        }), void 0 !== this.PGm && AudioSystem_1.AudioSystem.ExecuteAction(this.PGm, 0)
    }
    OnTick(t) {
        if (!this.l7d) {
            t > DRAG_START_DISTANCE && !this.LGm && (this.LGm = !0, this.AGm());
            var s = 1 / this.a7d.length,
                e = Math.abs(t % s) / s;
            let i = Math.floor(t / s);
            (i = i < 0 ? 0 : i) >= this.a7d.length ? (this.PlayRevelAnimation(), this.Open(!0)) : (this.h7d !== i &&
                (i > this.RGm ? (this.RGm = i, AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_FIRST)) : i < this
                    .h7d ? AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_BACK) : AudioSystem_1.AudioSystem
                    .PostEvent(AUDIO_TEAR_AGAIN), this.m7d(i)), (s = i - 1) > this.nqm && (this.aqm(s), this
                    .oqm[s].PlaySequencePurely("Emoji")), -1 == s && this.aqm(-1), s = MathUtils_1.MathUtils
                .Lerp(shineDissolve[i - 1] ?? 0, shineDissolve[i], e), this.tAm?.SetNiagaraVarFloat("Dissolve",
                    s), this.Fqm?.SetNiagaraVarFloat("Dissolve", s), this.ZPm.A = MathUtils_1.MathUtils.Lerp(
                    glowMaskOffsetV[i - 1] ?? DEFAULT_GLOW_MASK_UV_OFFSET, glowMaskOffsetV[i], e), this.iAm
                ?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.ZPm), this.Vqm
                ?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.ZPm), s = MathUtils_1.MathUtils.Lerp(
                    glowAlpha[i - 1] ?? 0, glowAlpha[i], e), this.iAm?.SetAlpha(s), this.Vqm?.SetAlpha(s),
                AudioSystem_1.AudioSystem.SetRtpcValue(AUDIO_RTPC_TEAR, 100 * t))
        }
    }
    IsUnOpened() {
        return !this.l7d
    }
    m7d(i) {
        this.a7d[this.h7d]?.SetUIActive(!1), this.a7d[i]?.SetUIActive(!0), this.iqm[this.h7d]?.SetUIActive(!1), this
            .iqm[i]?.SetUIActive(!0), this.h7d = i
    }
    aqm(i) {
        this.rqm[this.nqm]?.SetUIActive(!1), this.rqm[i]?.SetUIActive(!0), this.nqm = i
    }
    SetTearShadowActive(i) {
        this.sqm?.SetUIActive(i)
    }
    Open(i) {
        if (this.l7d = !0, this.eAm?.SetUIActive(!1), this.sqm?.SetUIActive(!1), this.aqm(-1), this.OnOpened(), i)
            switch (0 !== this.wGm && (void 0 !== this.PGm && (AudioSystem_1.AudioSystem.ExecuteAction(this.PGm, 0),
                        this.PGm = void 0), AudioSystem_1.AudioSystem.SetRtpcValue(AUDIO_RTPC_TEAR, 0),
                    AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_LOOP_STOP)), this.wGm) {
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
    AGm() {
        2 === this.wGm ? this.rAm?.SetUIActive(!0) : 1 === this.wGm && this.Nqm?.SetUIActive(!0), 0 !== this.wGm &&
            AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_START)
    }
    OnStartDragging() {
        0 !== this.wGm && (this.PGm = AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_LOOP))
    }
    OnStopDragging() {
        0 !== this.wGm && (void 0 !== this.PGm && (AudioSystem_1.AudioSystem.ExecuteAction(this.PGm, 0, {
            TransitionDuration: AUDIO_FADE_OUT_TIME
        }), this.PGm = void 0), AudioSystem_1.AudioSystem.PostEvent(AUDIO_TEAR_LOOP_STOP))
    }
    OnOpened() {
        this.OpenedCallback?.()
    }
    Reset() {
        this.l7d = !1, this.eAm.SetUIActive(!0), this.m7d(0), this.tAm?.SetNiagaraVarFloat("Dissolve", 0), this.Fqm
            ?.SetNiagaraVarFloat("Dissolve", 0), this.ZPm.A = DEFAULT_GLOW_MASK_UV_OFFSET, this.iAm
            ?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.ZPm), this.Vqm
            ?.SetCustomMaterialVectorParameter(GLOW_MASK_UV_NAME, this.ZPm), this.iAm?.SetAlpha(0), this.Vqm
            ?.SetAlpha(0), this.rAm?.SetUIActive(!1), this.Nqm?.SetUIActive(!1), this.RGm = 0, this.LGm = !1
    }
    RefreshEffectVisible(i) {
        this.wGm = i, this.sqm.SetUIActive(0 === i), this.jqm?.SetUIActive(2 === i), this.jqm?.SetAlpha(2 === i ?
            1 : 0), this.Hqm?.SetUIActive(1 === i), this.Hqm?.SetAlpha(1 === i ? 1 : 0)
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
        return this.jqm
    }
    GetFxControlMinor() {
        return this.Hqm
    }
    $qm() {
        this.tAm = this.GetUiNiagara(3), this.iAm = this.GetTexture(4), this.rAm = this.GetUiNiagara(2), this.Fqm =
            this.GetUiNiagara(13), this.Nqm = this.GetUiNiagara(12), this.Vqm = this.GetTexture(11), this.jqm = this
            .GetItem(14), this.Hqm = this.GetItem(15), this.tAm?.SetUIActive(!0), this.iAm?.SetUIActive(!0), this
            .rAm?.SetUIActive(!1), this.Fqm?.SetUIActive(!0), this.Nqm?.SetUIActive(!1), this.Vqm?.SetUIActive(!0),
            this.jqm?.SetUIActive(!1), this.Hqm?.SetUIActive(!1)
    }
}
exports.PrizeDrawingTearCoverItem = PrizeDrawingTearCoverItem;
//# sourceMappingURL=PrizeDrawingTearCoverItem.js.map
