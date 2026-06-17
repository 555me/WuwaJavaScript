"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuestReviewNodeItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    QuestReviewDefine_1 = require("../../QuestReviewDefine"),
    NODE_STATE_TRANS_ANIM_DELAY = 1800,
    NODE_TRIGGER_ANIM_DELAY = 20,
    NODE_FUSION_ANIM_INTERVAL = 100;
class QuestReviewNodeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.s81 = void 0, this.a81 = void 0, this.h81 = void 0, this.l81 = void 0, this
            .Hea = void 0, this.vAu = void 0, this.pDe = void 0, this.osu = () => {
                let t = "ActivateClose";
                this._81(this.pDe) ? t = "ActivateClose" : this.u81(this.pDe) ? t = "ActivateCloseC" : this.c81(
                        this.pDe) ? t = "NotClose" : this.d81(this.pDe) && (t = "NotCloseB"), this.Hea
                    ?.PlayLevelSequenceByName(t)
            }, this.$xt = t => {
                this.GetRootActor()
                    ?.IsValid() && ("Flame" === t && (this.s81?.SetUiActive(!1), this.s81?.SetToggleInteractive(
                            !0), ControllerHolder_1.ControllerHolder.QuestReviewController.SetBurnFinish()),
                        "Change" === t && (this.s81?.SetUiActive(!1), this.s81?.SetToggleInteractive(!0)),
                        "Trigger" === t) && ControllerHolder_1.ControllerHolder.QuestReviewController
                    .SetNewTabUnlockFinish()
            }
    }
    get j3() {
        return this.vAu
    }
    set j3(t) {
        this.vAu && TimerSystem_1.TimerSystem.Has(this.vAu) && TimerSystem_1.TimerSystem.Remove(this.vAu), this
            .vAu = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this.s81 =
            new QuestReviewNodeNormalItem(this.GetItem(5)), this.a81 = new QuestReviewNodeDestroyItem, this
            .h81 = new QuestReviewNodeStarItem, this.l81 = new QuestReviewNodeStarDestroyItem;
        var t = [],
            e = this.GetItem(1)
            .GetOwner(),
            e = (t.push(this.s81.CreateByActorAsync(e)), this.GetItem(2)
                .GetOwner()),
            e = (t.push(this.a81.CreateByActorAsync(e)), this.GetItem(3)
                .GetOwner()),
            e = (t.push(this.h81.CreateByActorAsync(e)), this.GetItem(4)
                .GetOwner());
        t.push(this.l81.CreateByActorAsync(e)), await Promise.all(t), this.s81.SetSeqPlayer(this.Hea), this.a81
            .SetSeqPlayer(this.Hea), this.h81.SetSeqPlayer(this.Hea), this.l81.SetSeqPlayer(this.Hea)
    }
    OnStart() {
        this.Hea.BindSequenceCloseEvent(this.$xt), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .OnQuestReviewMainViewBeforeHide, this.osu)
    }
    OnBeforeDestroy() {
        this.j3 = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .OnQuestReviewMainViewBeforeHide, this.osu)
    }
    Refresh(t) {
        this.pDe = t, this.s81.SetUiActive(this._81(t)), this.a81.SetUiActive(this.u81(t)), this.h81
            .SetUiActive(this.c81(t)), this.l81.SetUiActive(this.d81(t)), t.ShouldHide ? this.GetRootItem()
            .SetAlpha(0) : (this.GetRootItem()
                .SetAlpha(1), this._81(t) && (this.Hea?.PlayLevelSequenceByName("Flame"), this.Hea
                    ?.StopCurrentSequence(), this.s81.Refresh(t)), this.u81(t) && this.a81.Refresh(t), this.c81(
                    t) && this.h81.Refresh(t), this.d81(t) && this.l81.Refresh(t), this.Blu(t))
    }
    Blu(t) {
        var e, i, s = ModelManager_1.ModelManager.QuestReviewModel.GetQuestReviewLineDataById(t.LineId);
        s?.SkipAnim || (this._81(t) ? ModelManager_1.ModelManager.QuestReviewModel.IsFirstEntry() ? (this.I_u(
            t), t.Data?.IsFirstTimeShow && (t.Data.IsFirstTimeShow = !1), s?.IsFirstTimeShow && (s
                .IsFirstTimeShow = !1)) : (s?.IsShow && s?.IsFirstTimeShow && (this.nsu(t), t.Data
            ?.IsFirstTimeShow) && (t.Data.IsFirstTimeShow = !1), t.Data?.IsFirstTimeShow ? (this
            .nsu(t), t.Data.IsFirstTimeShow = !1) : this.Hea.PlayLevelSequenceByName(
            "ActivateStart")) : this.u81(t) ? s?.IsDestroy && s?.IsFirstTimeDestroy ? (this.ssu(t), t
            .Data?.IsFirstTimeShow && (t.Data.IsFirstTimeShow = !1)) : this.Hea.PlayLevelSequenceByName(
            "ActivateStartC") : this.c81(t) ? (e = t.LineId === QuestReviewDefine_1.NEW_QUEST_LINE, i =
            ModelManager_1.ModelManager.QuestReviewModel.HasQuestLineFused(), e && !i ? (this.h81
                ?.SetUiActive(!1), this.j3 = TimerSystem_1.TimerSystem.Delay(() => {
                    this.h81?.SetUiActive(!0), this.Hea.PlayLevelSequenceByName("UnTrigger")
                }, NODE_TRIGGER_ANIM_DELAY)) : this.Hea.PlayLevelSequenceByName("NotStart")) : this.d81(
            t) && (s?.IsDestroy && s?.IsFirstTimeDestroy ? (this.asu(t), t.Data?.IsFirstTimeShow && (t
            .Data.IsFirstTimeShow = !1)) : this.Hea.PlayLevelSequenceByName("NotStartB")))
    }
    _81(t) {
        var e = ModelManager_1.ModelManager.QuestReviewModel.GetPredecessorNodeByNodeId(t.Data?.Id ?? 0);
        return !!t.Data && 0 !== t.Data.State && !t.IsDestroy && (t.Data.ShowOnceUnlock || !e || 3 === e?.State)
    }
    u81(t) {
        return !!t.Data && t.IsDestroy
    }
    c81(t) {
        var e = ModelManager_1.ModelManager.QuestReviewModel.GetPredecessorNodeByNodeId(t.Data?.Id ?? 0);
        return (!t.Data || 0 === t.Data.State || !t.Data.ShowOnceUnlock && !!e && e.State < 3) && !t.IsDestroy
    }
    d81(t) {
        var e = ModelManager_1.ModelManager.QuestReviewModel.GetPredecessorNodeByNodeId(t.Data?.Id ?? 0);
        return (!t.Data || 0 === t.Data.State || !t.Data.ShowOnceUnlock && !!e && e.State < 3) && t.IsDestroy
    }
    nsu(t) {
        this.s81?.SetUiActive(!1), this.h81?.SetUiActive(!0), this.h81?.Refresh(t), this.Hea
            .PlayLevelSequenceByName("NotStart");
        const e = ModelManager_1.ModelManager.QuestReviewModel.GetQuestReviewLineDataById(t.LineId);
        this.j3 = TimerSystem_1.TimerSystem.Delay(() => {
            this.s81?.SetUiActive(!0), this.Hea?.PlayLevelSequenceByName(e.ShowSeqName)
        }, NODE_TRIGGER_ANIM_DELAY)
    }
    I_u(t) {
        this.s81?.SetUiActive(!1), this.h81?.SetUiActive(!0), this.h81?.Refresh(t);
        const e = ModelManager_1.ModelManager.QuestReviewModel.GetQuestReviewLineDataById(t.LineId);
        this.j3 = TimerSystem_1.TimerSystem.Delay(() => {
            this.s81?.SetUiActive(!0), this.Hea?.PlayLevelSequenceByName(e.NodeFirstActivateSeqName)
        }, NODE_STATE_TRANS_ANIM_DELAY)
    }
    async ssu(t) {
        this.a81?.SetUiActive(!1), this.s81?.SetUiActive(!0), this.s81?.SetToggleInteractive(!1), this.s81
            ?.Refresh(t);
        const e = ModelManager_1.ModelManager.QuestReviewModel.GetQuestReviewLineDataById(t.LineId);
        e.IsFusionLine ? (this.Hea?.PlayLevelSequenceByName("Flame"), this.Hea?.StopCurrentSequence(),
                await ControllerHolder_1.ControllerHolder.QuestReviewController.BurnFinishPromise.Promise,
                await TimerSystem_1.TimerSystem.Wait(Math.max(NODE_FUSION_ANIM_INTERVAL * t.SlotIndex,
                    TimerSystem_1.MIN_TIME)), await this.Hea?.PlaySequenceAsync(e.DestroySeqName,
                    new CustomPromise_1.CustomPromise), 4 === e.DisplayOrder && ControllerHolder_1
                .ControllerHolder.QuestReviewController.SetFusionFinish()) : this.j3 = TimerSystem_1.TimerSystem
            .Next(() => {
                this.a81?.SetUiActive(!0), this.Hea?.PlayLevelSequenceByName(e.DestroySeqName)
            })
    }
    async asu(t) {
        this.l81?.SetUiActive(!1), this.h81?.SetUiActive(!0), this.h81?.Refresh(t);
        const e = ModelManager_1.ModelManager.QuestReviewModel.GetQuestReviewLineDataById(t.LineId);
        e.IsFusionLine ? (await ControllerHolder_1.ControllerHolder.QuestReviewController.BurnFinishPromise
                .Promise, await TimerSystem_1.TimerSystem.Wait(TimerSystem_1.MIN_TIME), await TimerSystem_1
                .TimerSystem.Wait(Math.max(NODE_FUSION_ANIM_INTERVAL * t.SlotIndex, TimerSystem_1.MIN_TIME)),
                this.l81?.SetUiActive(!e.IsFusionLine), this.Hea?.PlayLevelSequenceByName("Unchange")) : this
            .j3 = TimerSystem_1.TimerSystem.Next(() => {
                this.l81?.SetUiActive(!e.IsFusionLine), this.Hea?.PlayLevelSequenceByName("NotFlameA")
            })
    }
}
exports.QuestReviewNodeItem = QuestReviewNodeItem;
class QuestReviewNodeItemBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SeqPlayer = void 0
    }
    Refresh(t) {}
    SetSeqPlayer(t) {
        this.SeqPlayer = t
    }
    PlaySeqByName(t) {
        this.SeqPlayer?.PlayLevelSequenceByName(t)
    }
}
const NORMAL_VERTICAL_LINE_HEIGHT = 50,
    BRANCHING_VERTICAL_LINE_HEIGHT = 320,
    LINE_ALPHA = .5;
class QuestReviewNodeNormalItem extends QuestReviewNodeItemBase {
    constructor(t) {
        super(), this.hsu = t, this.Pe = void 0, this.tW1 = () => {
            ControllerHolder_1.ControllerHolder.QuestReviewController.OpenQuestNodeDetail(this.Pe.Id), this
                .GetExtendToggle(13)
                .SetToggleState(0), this.Pe.HasRedDot = !1, this.hsu.SetUIActive(!1)
        }, this.m2u = t => {
            this.Pe?.Id === t && this.hsu.SetUIActive(!1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UISprite],
            [7, UE.UISprite],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UISprite],
            [12, UE.UISprite],
            [13, UE.UIExtendToggle],
            [14, UE.UITexture]
        ], this.BtnBindInfo = [
            [13, this.tW1]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnOpenQuestReviewDetail, this.m2u)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnOpenQuestReviewDetail, this.m2u)
    }
    Refresh(t) {
        this.Pe = t.Data, this.GetRootItem()
            .SetAlpha(1), this.f81.SetAlpha(LINE_ALPHA), this.m81.SetAlpha(LINE_ALPHA), this.SetTextureByPath(this
                .Pe.ImageSmall, this.GetTexture(0)), this.SetTextureByPath(this.Pe.ImageSmall, this.GetTexture(14)),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), this.Pe.TitleId), this.GetItem(8)
            .SetUIActive(1 === this.Pe.LineType), this.GetItem(9)
            .SetUIActive(0 === this.Pe.LineType);
        var e = this.Pe.IsBranching ? BRANCHING_VERTICAL_LINE_HEIGHT : NORMAL_VERTICAL_LINE_HEIGHT,
            e = (this.m81.SetHeight(e), this.m81.SetUIActive(this.Pe.IsBranching), this.GetSprite(4)
                .SetUIActive(!t.IsLastSlotEmpty), this.SetSpriteByPath(t.RoundIcon, this.GetSprite(4), !1), this
                .iZ1(t), ModelManager_1.ModelManager.QuestReviewModel.GetQuestReviewLineDataById(t.LineId));
        this.hsu.SetUIActive(t.Data.HasRedDot && !e.IsDestroy)
    }
    SetToggleInteractive(t) {
        this.GetExtendToggle(13)
            .SetSelfInteractive(t)
    }
    get m81() {
        return 0 === this.Pe.LineType ? this.GetSprite(2) : this.GetSprite(12)
    }
    get f81() {
        return 0 === this.Pe.LineType ? this.GetSprite(1) : this.GetSprite(10)
    }
    get rZ1() {
        return 0 === this.Pe.LineType ? this.GetSprite(6) : this.GetSprite(11)
    }
    iZ1(t) {
        this.m81.SetColor(UE.Color.FromHex(t.LineColorHex)), this.f81.SetColor(UE.Color.FromHex(t.LineColorHex)),
            this.rZ1.SetColor(UE.Color.FromHex(t.LineColorHex))
    }
}
class QuestReviewNodeDestroyItem extends QuestReviewNodeItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite]
        ]
    }
    Refresh(t) {
        this.GetRootItem()
            .SetAlpha(1), this.GetSprite(0)
            .SetAlpha(LINE_ALPHA), this.GetSprite(1)
            .SetAlpha(LINE_ALPHA), this.GetSprite(1)
            .SetUIActive(!t.IsLastSlotEmpty), this.SetSpriteByPath(t.RoundIcon, this.GetSprite(1), !1);
        t = UE.Color.FromHex(t.LineColorHex);
        this.GetSprite(0)
            .SetColor(t)
    }
}
const STAR_HORIZONTAL_LINE_STRETCH_RIGHT = -190;
class QuestReviewNodeStarItem extends QuestReviewNodeItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UISprite]
        ]
    }
    Refresh(t) {
        this.GetRootItem()
            .SetAlpha(1), this.GetSprite(0)
            .SetAlpha(LINE_ALPHA), this.GetSprite(2)
            .SetAlpha(LINE_ALPHA), this.GetSprite(1)
            .SetAlpha(LINE_ALPHA), this.GetSprite(1)
            .SetUIActive(!t.IsLastSlotEmpty), this.SetSpriteByPath(t.RoundIcon, this.GetSprite(1), !1), this
            .SetSpriteByPath(t.StarIcon, this.GetSprite(3), !1), this.GetSprite(0)
            .SetUIActive(!0), this.GetSprite(2)
            .SetUIActive(!1);
        var e = t.IsLastSlot ? 0 : STAR_HORIZONTAL_LINE_STRETCH_RIGHT,
            e = (this.f81.SetStretchRight(e), UE.Color.FromHex(t.LineColorHex));
        this.f81.SetColor(e)
    }
    get f81() {
        return this.GetSprite(0)
    }
}
class QuestReviewNodeStarDestroyItem extends QuestReviewNodeItemBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIItem]
        ]
    }
    Refresh(t) {
        this.GetRootItem()
            .SetAlpha(1), this.GetSprite(0)
            .SetAlpha(LINE_ALPHA), this.GetSprite(1)
            .SetAlpha(LINE_ALPHA), this.GetSprite(1)
            .SetUIActive(!t.IsLastSlotEmpty), this.GetItem(2)
            .SetUIActive(!t.IsLastSlotEmpty), this.SetSpriteByPath(t.RoundIcon, this.GetSprite(1), !1);
        var e = UE.Color.FromHex(t.LineColorHex),
            e = (this.GetSprite(0)
                .SetColor(e), t.IsLastSlot ? 0 : STAR_HORIZONTAL_LINE_STRETCH_RIGHT);
        this.GetSprite(0)
            .SetStretchRight(e)
    }
}
//# sourceMappingURL=QuestReviewNodeItem.js.map
