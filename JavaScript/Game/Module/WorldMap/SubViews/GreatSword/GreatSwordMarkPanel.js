"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GreatSwordMarkPanel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    MapMarkByMarkId_1 = require("../../../../../Core/Define/ConfigQuery/MapMarkByMarkId"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    WorldMapSecondaryUiLayoutA_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutA"),
    WorldMapSecondaryUiLayoutHelper_1 = require("../WorldMapSecondaryUiLayout/WorldMapSecondaryUiLayoutHelper"),
    GreatSwordMarkTargetListPanel_1 = require("./GreatSwordMarkTargetListPanel");
class GreatSwordMarkPanel extends WorldMapSecondaryUiLayoutA_1.WorldMapSecondaryUiLayoutA {
    constructor() {
        super(...arguments), this.u2o = void 0, this.z7a = void 0, this.OnConfirmBtnClick = () => {
            this.HandleTeleport()
        }
    }
    GetResourceId() {
        return "UiItem_GeneralPanel_Prefab"
    }
    OnStart() {
        this.z7a = new GreatSwordMarkTargetListPanel_1.GreatSwordMarkTargetListPanel, this.z7a.Initialize(this
            .GetVerticalLayout(16)), super.OnStart()
    }
    async OnBeforeShowWorldMapSecondaryUiAsync(r) {
        this.u2o = r, 42 === (this.LayoutContext.MarkItem = r)
            .MarkType && (this.SetActive(!1), r = r.MarkConfig.RelativeId, await ControllerHolder_1
                .ControllerHolder.GreatSwordController.RequestGreatSwordChallengeMarkItemPanelInfo(r))
    }
    SetupWorldMapSecondaryUiLayout() {
        super.SetupWorldMapSecondaryUiLayout(), this.GetVerticalLayout(7)
            .RootUIComp.SetUIActive(!1), this.GetItem(6)
            .SetUIActive(!1), this.GetVerticalLayout(5)
            .RootUIComp.SetUIActive(!1), this.GetItem(32)
            .SetUIActive(!1), this.LayoutContext?.SetConfirmBtnActive(!0)
    }
    OnShowWorldMapSecondaryUi(r) {
        var e = this.u2o.MarkConfigId,
            a = MapMarkByMarkId_1.configMapMarkByMarkId.GetConfig(e);
        a ? (WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateConfirmButtonEnableClickByTeleportState(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper
            .UpdateConfirmButtonTextWithFastMoveStyle(this.LayoutContext), WorldMapSecondaryUiLayoutHelper_1
            .WorldMapSecondaryUiLayoutHelper.UpdateIconAndTitle(this.LayoutContext),
            WorldMapSecondaryUiLayoutHelper_1.WorldMapSecondaryUiLayoutHelper.UpdateAreaTxtByConfigMarkItem(
                this.LayoutContext), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), a.MarkDesc), this
            .UpdateMultiMap(), this.UpdateTopRightIconActive(), this.UpdateHidePlayMapTipPanel(), this
            .GetVerticalLayout(16)
            .RootUIComp.SetUIActive(!0), this.v4e()) : Log_1.Log.CheckError() && Log_1.Log.Error("Map", 88,
            "缺少标记配置", ["MarkId", e])
    }
    v4e() {
        var e = ModelManager_1.ModelManager.GreatSwordChallengeModel.GetChallenge();
        if (e)
            for (let r = 0; r < e.SubChallenges.length; ++r) {
                var a = e.SubChallenges[r],
                    o = this.z7a.AddItemByKey("Target_" + r);
                o.SetDescTxt(a.Config.MapGoalText), o.SetState(a.Completed)
            }
    }
    OnBeforeDestroy() {
        this.z7a.Clear(), super.OnBeforeDestroy()
    }
}
exports.GreatSwordMarkPanel = GreatSwordMarkPanel;
//# sourceMappingURL=GreatSwordMarkPanel.js.map
