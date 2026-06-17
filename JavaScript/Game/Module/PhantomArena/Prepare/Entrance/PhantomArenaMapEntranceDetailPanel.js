"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaMapEntranceDetailPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ConditionGroupData_1 = require("../../../Activity/ConditionGroupData"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    CardElementItem_1 = require("../../Common/CardItem/Item/CardElementItem");
class PhantomArenaMapEntranceDetailPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Mli = void 0, this.H3e = void 0, this.Wpm = void 0, this.hyc = 0, this.$pt =
            void 0, this.Psf = 0, this.BaseCloseCallBack = void 0, this.Asf = void 0, this.K3t = e => {
                "Close" === e && this.Gh_()
            }, this.Close = (e, t = !0) => {
                this.Asf = e, this.Psf = 1, t ? this.$pt?.PlaySequence("Close") : this.Gh_()
            }, this.Awe = () => {
                this.Close()
            }, this.g5m = () => {
                var e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(this.hyc);
                e ? 2 === ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeStateById(this
                    .hyc) ? this.EPf(e.TeleporterId, e.ReChallengeQuestId) : this.kwf(e.TeleporterId, e
                    .QuestId) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
                    "PhantomArenaMapEntranceDetailPanel:获取挑战信息失败", ["ChallengeId", this.hyc])
            }, this.YCu = () => {
                UiManager_1.UiManager.ResetToBattleView()
            }, this.ru_ = () => {
                var e = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(this.hyc);
                if (e) {
                    var t = [],
                        i = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(e
                            .OpenConditionGroupId);
                    if (i) {
                        for (const a of i) {
                            var n = ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(a);
                            if (n) {
                                let e = -1;
                                if (!StringUtils_1.StringUtils.IsEmpty(n.Description)) {
                                    n.AccessId && (r = ConfigManager_1.ConfigManager.GetWayConfig
                                        ?.GetConfigById(n.AccessId), e = r?.SkipName ?? -1);
                                    var r = ModelManager_1.ModelManager.PhantomArenaModel
                                        ?.GetPermanentChallengeData(this.hyc);
                                    const o = {
                                        ConditionId: a,
                                        ConditionTextId: n.Description,
                                        IsFinished: r?.qS_.includes(a) ?? !1,
                                        AccessId: n.AccessId,
                                        AccessType: e
                                    };
                                    t.push(o)
                                }
                            } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取条件配置失败", [
                                "ConditionId", a
                            ])
                        }
                        const o = new ConditionGroupData_1.ConditionGroupData(e.OpenConditionGroupId, t);
                        UiManager_1.UiManager.OpenView("CommonConditionView", o)
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取条件组失败", [
                        "OpenConditionGroupId", e?.OpenConditionGroupId
                    ])
                } else Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取挑战信息失败", ["ChallengeId",
                    this.hyc
                ])
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIHorizontalLayout],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIHorizontalLayout],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.Awe],
            [11, this.g5m]
        ]
    }
    async OnBeforeStartAsync() {
        await this.Qpm()
    }
    OnStart() {
        this.Mli = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(5), () => new CardElementItem_1
                .CardElementItem), this.H3e = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(9),
            () => {
                    return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
                }), this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.GetRootItem()), this.$pt
            .BindOnEndSequenceEvent(this.K3t)
    }
    ShowPanel(e) {
        this.SetActive(!0), this.$pt?.ReplaySequence("Start"), this.Refresh(e), this.Psf = 0, this.$pt
            ?.IsSequenceInPlaying("Start") ? this.$pt?.ReplaySequence("Start") : this.$pt?.PlaySequence(
            "Start"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SetWorldMapCursorButtonVisible, !
                1)
    }
    Gh_() {
        this.SetActive(!1), this.m2e()
    }
    m2e() {
        this.Psf = 2, this.BaseCloseCallBack?.(), this.Asf?.(), this.Asf = void 0, EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.SetWorldMapCursorButtonVisible, !0)
    }
    kwf(e, t) {
        var i = ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t);
        1 !== i && 2 !== i || (ControllerHolder_1.ControllerHolder.QuestNewController.RequestTrackQuest(t, !0,
                    2), i = ModelManager_1.ModelManager.QuestNewModel.GetQuest(t), EventSystem_1.EventSystem
                .Emit(EventDefine_1.EEventName.OnLogicTreeTrackUpdate, i.Tree.BtType, i.Tree.TreeIncId)),
            ControllerHolder_1.ControllerHolder.WorldMapController.TryTeleport(e, this.YCu)
    }
    EPf(e, t) {
        var t = ModelManager_1.ModelManager.QuestNewModel?.GetQuestState(t);
        1 === t || 2 === t ? ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(423))
                .FunctionMap.set(2, () => {
                    ControllerHolder_1.ControllerHolder.WorldMapController.TryTeleport(e, this.YCu)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) :
            ControllerHolder_1.ControllerHolder.WorldMapController.TryTeleport(e, this.YCu)
    }
    Refresh(e) {
        this.hyc = e;
        var t, i, n = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(e);
        n ? (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(1), n.ChallengeName), this.GetText(2)
                ?.SetText(n.NpcLevel.toString()), i = (t = ModelManager_1.ModelManager.PhantomArenaModel
                    ?.GetPermanentChallengeData(e)
                    ?.lpf ?? !0) ? n.NpcName : "PhantomBattle_1164", LguiUtil_1.LguiUtil.TrySetLocalTextNew(this
                    .GetText(3), i), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(4), n.NpcTitle),
                LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(7), n.FieldInfoDesc), i = t ? n.NpcDesc :
                "PhantomBattle_1165", LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(8), i), t = n
                .Elements, this.Mli?.RefreshByData(t), 2 === ModelManager_1.ModelManager.PhantomArenaModel
                ?.GetPermanentChallengeStateById(e) ? LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(13),
                    "PhantomBattle_1155") : LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(13),
                    "PhantomBattle_1154"), i = ModelManager_1.ModelManager.PhantomArenaModel
                ?.GetPermanentRewardListByChallengeId(e), this.H3e?.RefreshByData(i), this.Kpm()) : Log_1.Log
            .CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取挑战信息失败", ["ChallengeId", e])
    }
    Kpm() {
        var e;
        ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(this.hyc) ? (e = 0 ===
            ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeStateById(this.hyc), this
            .Wpm?.SetUiActive(!1), this.GetButton(11)
            ?.RootUIComp.SetUIActive(!0), e && this.Dsf()) : Log_1.Log.CheckError() && Log_1.Log.Error(
            "PhantomArena", 87, "获取挑战配置失败", ["ChallengeId", this.hyc])
    }
    Dsf() {
        var e, t = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(this.hyc);
        t ? (e = ConfigManager_1.ConfigManager.ConditionConfig?.GetGroupConditionIds(t.OpenConditionGroupId)) ?
            ((e = this.xsf(e)) && this.Wpm?.SetTextByTextId(e), this.Wpm?.SetUiActive(!0), this.Wpm
                ?.SetButtonVisible(!0), this.GetButton(11)
                ?.RootUIComp.SetUIActive(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87,
                "获取条件组失败", ["OpenConditionGroupId", t.OpenConditionGroupId]) : Log_1.Log.CheckError() && Log_1
            .Log.Error("PhantomArena", 87, "获取挑战配置失败", ["ChallengeId", this.hyc])
    }
    xsf(e) {
        var t = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeData(this.hyc);
        for (const i of e)
            if (!t?.qS_.includes(i)) return (ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(
                    i))
                ?.Description
    }
    async Qpm() {
        this.Wpm = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.Wpm.ButtonCallBack = this
            .ru_, await this.Wpm.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner())
    }
    get IsUiOpen() {
        return 0 === this.Psf
    }
    get IsUiCloseComplete() {
        return 2 === this.Psf
    }
    get IsUiClose() {
        return 1 === this.Psf
    }
}
exports.PhantomArenaMapEntranceDetailPanel = PhantomArenaMapEntranceDetailPanel;
//# sourceMappingURL=PhantomArenaMapEntranceDetailPanel.js.map
