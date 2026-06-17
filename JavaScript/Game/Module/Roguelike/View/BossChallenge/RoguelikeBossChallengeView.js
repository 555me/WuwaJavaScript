"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeBossChallengeView = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
ButtonItem_1 = require("../../../Common/Button/ButtonItem");
RoguelikeBossChallengeDebuffListItem_1 = require("./RoguelikeBossChallengeDebuffListItem");
RoguelikeBossChallengeDefine_1 = require("./RoguelikeBossChallengeDefine");
RoguelikeBossChallengeListItem_1 = require("./RoguelikeBossChallengeListItem");
RoguelikeBossChallengeSwitchItem_1 = require("./RoguelikeBossChallengeSwitchItem");
SWITCH_LEFT_SEQUENCE_NAME = "SwitchL";
SWITCH_RIGHT_SEQUENCE_NAME = "SwitchR";
class RoguelikeBossChallengeView extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.lqe = void 0;
        this.Oe0 = void 0;
        this.Fe0 = void 0;
        this.ye0 = void 0;
        this.p9t = void 0;
        this.Ne0 = [];
        this.Ve0 = [];
        this.He0 = 0;
        this.Uh0 = void 0;
        this.Dh0 = void 0;
        this.xh0 = (e, i) =>
        {

            this.Ye0(this.Uh0)
        };
        this.je0 = e =>
        {

            this.$e0();
            this.Bh0(e)
        };
        this.lPe = () =>
        {

            this.CloseMe()
        };
        this.Htu = () =>
        {

            var e = this.Oe0?.GetCurrentBossId() ?? 0;
            0 !== e && ControllerHolder_1.ControllerHolder.RoguelikeController.RoguelikeBossChallengeSelectBossRequest(e; e =>
            {

                e && this.CloseMe()
            })
        };
        this.Ke0 = () =>
        {

            this.ye0?.OnDescModelChange()
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(1));
        this.lqe.SetCloseCallBack(this.lPe);
        this.Oe0 = new RoguelikeBossChallengeSwitchItem_1.RoguelikeBossChallengeSwitchItem, await this.Oe0.CreateThenShowByActorAsync(this.GetItem(2).GetOwner());
        this.Fe0 = new RoguelikeBossChallengeListItem_1.RoguelikeBossChallengeListItem, await this.Fe0.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
        this.ye0 = new RoguelikeBossChallengeDebuffListItem_1.RoguelikeBossChallengeDebuffListItem, await this.ye0.CreateThenShowByActorAsync(this.GetItem(4).GetOwner());
        this.p9t = new ButtonItem_1.ButtonItem(this.GetItem(5));
        this.p9t.SetFunction(this.Htu)
    }
    OnStart()
    {

        this.Oe0.SetOnBossChangedCallback(this.je0);
        this.Dh0 = this.GetTexture(0).GetOwner();
        this.Dh0.OnSequencePlayEvent.Bind(this.xh0);
        this.Qe0()
    }
    OnBeforeDestroy()
    {

        this.Dh0?.OnSequencePlayEvent.Unbind();
        this.Dh0 = void 0
    }
    OnAddEventListener()
    {

        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeDataUpdate; this.Ke0)
    }
    OnRemoveEventListener()
    {

        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeDataUpdate; this.Ke0)
    }
    Qe0()
    {

        var e = this.OpenParam;
        if (e && 0 !== e.length)
        {

            var i = ModelManager_1.ModelManager.InstanceDungeonEntranceModel.InstanceId;
            i = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueInstConfig(i);
            const s = i?.SpecialBossIndex ? i?.SpecialBossIndex - 1 : -1;
            i = e.map((e, i) =>
            {

                var t = new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBossData;
                return t.Id = e.s5n;
                t.State = (0, RoguelikeBossChallengeDefine_1.convertProtoToBossState)(e.Y4n);
                t.IsSpecial = i === s, t
            });
            this.Ne0 = (0, RoguelikeBossChallengeDefine_1.sortBossDataListStable)(i);
            this.Ve0 = this.Ne0.filter(e => 1 === e.State).map(e => e.Id);
            this.He0 = this.Ne0.filter(e => 0 === e.State).length;
            this.Oe0.RefreshBossList(this.Ve0);
            this.$e0();
            this.kh0()
        }
    }
    Xe0(e)
    {

        var i;
        t = [];
        for (const s of this.Ne0) 0 === s.State && t.push(s);
        for (const h of this.Ne0)
            if (1 === h.State && h.Id === e)
            {

                t.push(h);
                break
            } for (const o of this.Ne0) 0 === o.State || 1 === o.State && o.Id === e || ((i = new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBossData).Id = o.Id; i.State = 2; i.IsSpecial = o.IsSpecial, t.push(i));
        return t
    }
    $e0()
    {

        var e = this.Oe0?.GetCurrentBossId() ?? 0;
        i = this.Xe0(e);
        this.Fe0.RefreshBossList(i, e)
    }
    kh0()
    {

        var e = this.Oe0?.GetCurrentBossId() ?? 0;
        0 !== e && (this.Ye0(e); this.ze0(e))
    }
    Bh0(e)
    {

        var i = this.Oe0?.GetCurrentBossId() ?? 0;
        0 !== i && (this.qh0() && (this.Gh0(); this.Ye0(this.Uh0)); this.Oh0(e, i); this.ze0(i))
    }
    Oh0(e, i)
    {

        e = this.Fh0(e);
        this.Uh0 = i;
        this.UiViewSequence?.PlayOrReplaySequenceByName(e, !0)
    }
    Ye0(e)
    {

        void 0 !== e && (this.Uh0 = void 0; e = ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(e)) && e.Stand && this.SetTextureByPath(e.Stand; this.GetTexture(0))
    }
    ze0(i)
    {

        var t = [];
        let s = this.Ne0.filter(e => 0 === e.State).length - 1;
        for (let e = this.Ne0.length - 1; 0 <= e; e--)
        {

            var h, o, n;
            r = this.Ne0[e];
            2 !== r.State && (0 === r.State && (void 0 !== (n = (ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(r.Id))?.Buffs.at(s)) && 0 !== n && ((h = new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBuffData).BossId = r.Id; h.Id = n; h.IsNew = !1, t.push(h)), s--); 1 === r.State && r.Id === i && void 0 !== (o = (ConfigManager_1.ConfigManager.RoguelikeConfig?.GetRogueTowerConfig(r.Id))?.Buffs.at(this.He0)) && 0 !== o) && ((n = new RoguelikeBossChallengeDefine_1.RoguelikeBossChallengeBuffData).BossId = r.Id; n.Id = o; n.IsNew = !0, t.push(n))
        }
        this.ye0?.RefreshDebuffList(t, i)
    }
    Fh0(e)
    {

        return 0 === e ? SWITCH_LEFT_SEQUENCE_NAME : SWITCH_RIGHT_SEQUENCE_NAME
    }
    qh0()
    {

        return this.UiViewSequence?.HasSequenceNameInPlaying(SWITCH_LEFT_SEQUENCE_NAME) || (this.UiViewSequence?.HasSequenceNameInPlaying(SWITCH_RIGHT_SEQUENCE_NAME) ?? !1)
    }
    Gh0()
    {

        let e = !1;
        return this.UiViewSequence?.HasSequenceNameInPlaying(SWITCH_LEFT_SEQUENCE_NAME) && (this.UiViewSequence?.StopSequenceByKey(SWITCH_LEFT_SEQUENCE_NAME, !1, !0); e = !0);
        this.UiViewSequence?.HasSequenceNameInPlaying(SWITCH_RIGHT_SEQUENCE_NAME) && (this.UiViewSequence?.StopSequenceByKey(SWITCH_RIGHT_SEQUENCE_NAME, !1, !0); e = !0), e
    }
    GetGuideUiItemAndUiItemForShowEx(e)
    {

        var i = String(e[0]);
        if ("RogueLikeBossChallengeDebuffDetail" === i) return i = Number(e[1]), (e = this.ye0) && (e = e.GetUiItemByIndex(i)) && (i = e.GetDetailBtn()?.GetRootComponent()) ? [i, i] : void 0
    }
}
exports.RoguelikeBossChallengeView = RoguelikeBossChallengeView;
//# sourceMappingURL=RoguelikeBossChallengeView.js.map
