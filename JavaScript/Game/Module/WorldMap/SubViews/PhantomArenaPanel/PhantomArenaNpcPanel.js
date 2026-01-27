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
        super(...arguments), this.hyc = 0, this.UFf = void 0, this.PNf = !1, this.OnConfirmBtnClick = () => {
            var e;
            this.PNf ? (e = this.GetUnFinishPreGuideQuestId(), UiManager_1.UiManager.OpenView("QuestView", e)) : ControllerHolder_1.ControllerHolder.PhantomArenaBattleController.TryTeleportChallenge(this.hyc, this.YCu)
        }, this.YCu = () => {
            UiManager_1.UiManager.ResetToBattleView()
        }
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    async OnBeforeStartAsync() {
        return this.UFf = new RewardItemBar_1.RewardItemBar, await this.UFf.CreateThenShowByActorAsync(this.GetItem(8).GetOwner()), super.OnBeforeStartAsync()
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetItem(14).SetUIActive(!1), this.GetItem(8).SetUIActive(!0), this.GetItem(32).SetUIActive(!1)
    }
    OnShowWorldMapSecondaryUi(e) {
        this.LayoutContext.MarkItem = e;
        var r, a = ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallengeByMarkId(e.MarkId);
        a ? (this.hyc = a.Id, a = ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentChallengeData(this.hyc)?.qgf ?? !0, LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.LayoutContext.Title, a ? e.MarkConfig?.MarkTitle : "PhantomBattle_1164"), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateIcon(this.LayoutContext), this.UpdateTopRightIconActive(), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaAndIconByConfigOrDynamicConfigMarkItem(this.LayoutContext), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.LayoutContext.DescriptionText, a ? e.MarkConfig?.MarkDesc : "PhantomBattle_1165"), a = ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentRewardListByChallengeId(this.hyc), r = 2 === ModelManager_1.ModelManager.PhantomArenaModel.GetPermanentChallengeStateById(this.hyc), this.UFf?.RebuildRewardsByData(a), this.UFf?.SetTitleNewTxt(r ? "PhantomBattle_1155" : "PhantomBattle_1154"), WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), this.LayoutContext?.SetConfirmBtnActive(!0), a = ConfigManager_1.ConfigManager.TextConfig.GetTextContentIdById("TeleportFastMove"), this.PNf = 0 < this.GetUnFinishPreGuideQuestId() && !r, this.LayoutContext?.SetConfirmBtnText(this.PNf ? "PhantomBattle_1183" : a), this.MapTipsActivateTipPanel?.SetUiActive(this.PNf), this.PNf && this.MapTipsActivateTipPanel?.SetActivatedTip("PhantomBattle_1182", !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("PhantomArena", 87, "获取挑战信息失败", ["MarkId", e.MarkId])
    }
    GetUnFinishPreGuideQuestId() {
        var r = (ConfigManager_1.ConfigManager.PhantomArenaConfig?.GetPhantomBattleChallenge(this.hyc))?.PreGuideQuest;
        if (r) {
            var a = r.length;
            for (let e = 0; e < a; e++)
                if (ModelManager_1.ModelManager.QuestNewModel.GetQuestState(r[e]) < Protocol_1.Aki.Protocol.hTs.a3_) return r[e]
        }
        return 0
    }
}
exports.PhantomArenaNpcPanel = PhantomArenaNpcPanel;
//# sourceMappingURL=PhantomArenaNpcPanel.js.map