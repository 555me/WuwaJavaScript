"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeBossChallengeView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    RoguelikeBossChallengeDebuffListItem_1 = require("./RoguelikeBossChallengeDebuffListItem"),
    RoguelikeBossChallengeDefine_1 = require("./RoguelikeBossChallengeDefine"),
    RoguelikeBossChallengeListItem_1 = require("./RoguelikeBossChallengeListItem"),
    RoguelikeBossChallengeSwitchItem_1 = require("./RoguelikeBossChallengeSwitchItem"),
    SWITCH_LEFT_SEQUENCE_NAME = "SwitchL",
    SWITCH_RIGHT_SEQUENCE_NAME = "SwitchR";
class RoguelikeBossChallengeView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.Of0 = void 0, this.Ff0 = void 0, this.yf0 = void 0, this
            .p9t = void 0, this.Nf0 = [], this.Vf0 = [], this.Hf0 = 0, this.H60 = void 0, this.j60 = void 0,
            this.$60 = (e, i) => {
                this.Yf0(this.H60)
            }, this.jf0 = e => {
                this.$f0(), this.W60(e)
            }, this.lPe = () => {
                this.CloseMe()
            }, this.Htu = () => {
                var e = this.Of0?.GetCurrentBossId() ?? 0;
                0 !== e && ControllerHolder_1.ControllerHolder.RoguelikeController
                    .RoguelikeBossChallengeSelectBossRequest(e, e => {
                        e && this.CloseMe()
                    })
            }, this.Kf0 = () => {
                this.yf0?.OnDescModelChange()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1)), this.lqe.SetCloseCallBack(this
            .lPe), this.Of0 = new RoguelikeBossChallengeSwitchItem_1.RoguelikeBossChallengeSwitchItem,
            await this.Of0.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), this.Ff0 = new RoguelikeBossChallengeListItem_1.RoguelikeBossChallengeListItem,
            await this.Ff0.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner()), this.yf0 = new RoguelikeBossChallengeDebuffListItem_1
            .RoguelikeBossChallengeDebuffListItem, await this.yf0.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner()), this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(5)), this.p9t.SetFunction(this
                .Htu)
    }
    OnStart() {
        this.Of0.SetOnBossChangedCallback(this.jf0), this.j60 = this.GetTexture(0)
            .GetOwner(), this.j60.OnSequencePlayEvent.Bind(this.$60), this.Qf0()
    }
    OnBeforeDestroy() {
        this.j60?.OnSequencePlayEvent.Unbind(), this.j60 = void 0
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeDataUpdate, this.Kf0)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeDataUpdate, this.Kf0)
    }
    Qf0() {
        var e = this.OpenParam;
        if (e && 0 !== e.length) {
            var i = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId,
                i = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueInstConfig(i);
            const s = i?.SpecialBossIndex ? i?.SpecialBossIndex - 1 : -1;
            i = e.map((e, i) => {
                var t = new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBossData;
                return t.Id = e.s5n, t.State = (0, RoguelikeBossChallengeDefine_1
                    .convertProtoToBossState)(e.Y4n), t.IsSpecial = i === s, t
            });
            this.Nf0 = (0, RoguelikeBossChallengeDefine_1.sortBossDataListStable)(i), this.Vf0 = this.Nf0
                .filter(e => 1 === e.State)
                .map(e => e.Id), this.Hf0 = this.Nf0.filter(e => 0 === e.State)
                .length, this.Of0.RefreshBossList(this.Vf0), this.$f0(), this.K60()
        }
    }
    Xf0(e) {
        var i, t = [];
        for (const s of this.Nf0) 0 === s.State && t.push(s);
        for (const h of this.Nf0)
            if (1 === h.State && h.Id === e) {
                t.push(h);
                break
            } for (const o of this.Nf0) 0 === o.State || 1 === o.State && o.Id === e || ((i =
                new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBossData)
            .Id = o.Id, i.State = 2, i.IsSpecial = o.IsSpecial, t.push(i));
        return t
    }
    $f0() {
        var e = this.Of0?.GetCurrentBossId() ?? 0,
            i = this.Xf0(e);
        this.Ff0.RefreshBossList(i, e)
    }
    K60() {
        var e = this.Of0?.GetCurrentBossId() ?? 0;
        0 !== e && (this.Yf0(e), this.zf0(e))
    }
    W60(e) {
        var i = this.Of0?.GetCurrentBossId() ?? 0;
        0 !== i && (this.Q60() && (this.X60(), this.Yf0(this.H60)), this.Y60(e, i), this.zf0(i))
    }
    Y60(e, i) {
        e = this.z60(e);
        this.H60 = i, this.UiViewSequence?.PlayOrReplaySequenceByName(e, !0)
    }
    Yf0(e) {
        void 0 !== e && (this.H60 = void 0, e = ConfigManager_1.ConfigManager.RoguelikeConfig
            ?.GetRogueTowerConfig(e)) && e.Stand && this.SetTextureByPath(e.Stand, this.GetTexture(0))
    }
    zf0(i) {
        var t = [];
        let s = this.Nf0.filter(e => 0 === e.State)
            .length - 1;
        for (let e = this.Nf0.length - 1; 0 <= e; e--) {
            var h, o, n, r = this.Nf0[e];
            2 !== r.State && (0 === r.State && (void 0 !== (n = (ConfigManager_1.ConfigManager.RoguelikeConfig
                        ?.GetRogueTowerConfig(r.Id))
                    ?.Buffs.at(s)) && 0 !== n && ((h = new RoguelikeBossChallengeDefine_1
                        .RoguelikeBossChallengeBuffData)
                    .BossId = r.Id, h.Id = n, h.IsNew = !1, t.push(h)), s--), 1 === r.State && r.Id === i &&
                void 0 !== (o = (ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(r.Id))
                    ?.Buffs.at(this.Hf0)) && 0 !== o) && ((n = new RoguelikeBossChallengeDefine_1
                    .RoguelikeBossChallengeBuffData)
                .BossId = r.Id, n.Id = o, n.IsNew = !0, t.push(n))
        }
        this.yf0?.RefreshDebuffList(t, i)
    }
    z60(e) {
        return 0 === e ? SWITCH_LEFT_SEQUENCE_NAME : SWITCH_RIGHT_SEQUENCE_NAME
    }
    Q60() {
        return this.UiViewSequence?.HasSequenceNameInPlaying(SWITCH_LEFT_SEQUENCE_NAME) || (this.UiViewSequence
            ?.HasSequenceNameInPlaying(SWITCH_RIGHT_SEQUENCE_NAME) ?? !1)
    }
    X60() {
        let e = !1;
        return this.UiViewSequence?.HasSequenceNameInPlaying(SWITCH_LEFT_SEQUENCE_NAME) && (this.UiViewSequence
                ?.StopSequenceByKey(SWITCH_LEFT_SEQUENCE_NAME, !1, !0), e = !0), this.UiViewSequence
            ?.HasSequenceNameInPlaying(SWITCH_RIGHT_SEQUENCE_NAME) && (this.UiViewSequence?.StopSequenceByKey(
                SWITCH_RIGHT_SEQUENCE_NAME, !1, !0), e = !0), e
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var i = String(e[0]);
        if ("RogueLikeBossChallengeDebuffDetail" === i) return i = Number(e[1]), (e = this.yf0) && (e = e
            .GetUiItemByIndex(i)) && (i = e.GetDetailBtn()
            ?.GetRootComponent()) ? [i, i] : void 0
    }
}
exports.RoguelikeBossChallengeView = RoguelikeBossChallengeView;
//# sourceMappingURL=RoguelikeBossChallengeView.js.map
