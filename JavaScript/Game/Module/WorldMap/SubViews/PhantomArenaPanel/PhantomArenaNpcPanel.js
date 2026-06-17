"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomArenaNpcPanel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    RewardItemBar_1 = require("../RewardItemBar"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper");
class PhantomArenaNpcPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.hyc = 0, this.h9f = void 0, this.fHf = !1, this.OnConfirmBtnClick = () => {
            var e;
            this.fHf ? (e = this.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView",
                    e)) : ControllerHolder_1.ControllerHolder.PhantomArenaBattleController
                .TryTeleportChallenge(this.hyc, this.YCu)
        }, this.YCu = () => {
            UiManager_1.UiManager.ResetToBattleView()
        }
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync() {
        return this.h9f = new RewardItemBar_1.RewardItemBar, await this.h9f.CreateThenShowByActorAsync(this
            .GetItem(8)
            .GetOwner()), super.OnBeforeStartAsync()
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetItem(14)
            .SetUIActive(!1), this.GetItem(8)
            .SetUIActive(!0), this.GetItem(32)
            .SetUIActive(!1)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e;
        var r, t, a = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(e
            .MarkId);
        a ? (this.hyc = a.Id, r = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeData(this
                    .hyc)
                ?.lpf ?? !0, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.LayoutContext.Title, r ? e.MarkConfig
                    ?.MarkTitle : "PhantomBattle_1164"), WorldMapSecondaryUiLayoutHelper_1
                .WorldMapSecondaryUiLayoutHelper.UpdateIcon(this.LayoutContext), this
            .UpdateTopRightIconActive(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
                .UpdateAreaAndIconByConfigOrDynamicConfigMarkItem(this.LayoutContext), LguiUtil_1.LguiUtil
                .TrySetLocalTextNew(this.LayoutContext.DescriptionText, r ? e.MarkConfig?.MarkDesc :
                    "PhantomBattle_1165"), r = ModelManager_1.ModelManager.PhantomArenaModel
                .GetPermanentRewardListByChallengeId(this.hyc), t = 2 === ModelManager_1.ModelManager
                .PhantomArenaModel.GetPermanentChallengeStateById(this.hyc), this.h9f?.RebuildRewardsByData(r),
                this.h9f?.SetTitleNewTxt(t ? "PhantomBattle_1155" : "PhantomBattle_1154"),
                WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
                .UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), this.ZJg(a)) : Log_1.Log
            .CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取挑战信息失败", ["MarkId", e.MarkId])
    }
    ZJg(e) {
        var r, t;
        1 === e.MapId ? (this.LayoutContext?.SetConfirmBtnActive(!0), r = ConfigManager_1.ConfigManager
                .TextConfig.GetTextContentIdById("TeleportFastMove"), t = 2 === ModelManager_1.ModelManager
                .PhantomArenaModel.GetPermanentChallengeStateById(this.hyc), this.fHf = 0 < this
                .GetUnFinishPreGuideQuestId() && !t, this.LayoutContext?.SetConfirmBtnText(this.fHf ?
                    "PhantomBattle_1183" : r), this.MapTipsActivateTipPanel?.SetUiActive(this.fHf), this.fHf &&
                this.MapTipsActivateTipPanel?.SetActivatedTip("PhantomBattle_1182", !1)) : (t = ConfigManager_1
                .ConfigManager.ConditionConfig?.GetGroupConditionIds(e.OpenConditionGroupId)) ? (r = this.xsf(
                t), t = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentChallengeStateById(this.hyc),
                r && 0 === t ? (this.LayoutContext?.SetConfirmBtnActive(!1), this.MapTipsActivateTipPanel
                    ?.SetUiActive(!0), this.MapTipsActivateTipPanel?.SetActivatedTip(r, !1)) : (this
                    .LayoutContext?.SetConfirmBtnActive(!0), this.MapTipsActivateTipPanel?.SetUiActive(!1))) :
            Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取条件组失败", ["OpenConditionGroupId", e
                .OpenConditionGroupId
            ])
    }
    xsf(e) {
        var r = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeData(this.hyc);
        for (const t of e)
            if (!r?.qS_.includes(t)) return (ConfigManager_1.ConfigManager.ConditionConfig?.GetConditionConfig(
                    t))
                ?.Description
    }
    GetUnFinishPreGuideQuestId() {
        var r = (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(this.hyc))
            ?.PreGuideQuest;
        if (r) {
            var t = r.length;
            for (let e = 0; e < t; e++)
                if (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(r[e]) < Protocol_1.Aki.Protocol.hTs
                    .a3_) return r[e]
        }
        return 0
    }
}
exports.PhantomArenaNpcPanel = PhantomArenaNpcPanel;
//# sourceMappingURL=PhantomArenaNpcPanel.js.map
