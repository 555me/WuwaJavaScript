"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingTopItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    BattleUiControl_1 = require("../../../BattleUi/BattleUiControl"),
    BattleVisibleChildView_1 = require("../../../BattleUi/Views/BattleChildView/BattleVisibleChildView"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class BossPilingTopItem extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.SPe = void 0, this.Aap = 0, this.Uap = 1, this.ParentLogic = void 0, this
            .Dap = !1, this.FWe = () => {
                this.Dap = !1, this.Aap = 0, this.dSe(), this.dZt()
            }, this.HKC = () => {
                var e = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon;
                e && ModelManager_1.ModelManager.BossPilingModel.CheckIsBossPiling() && ([e] = ModelManager_1
                    .ModelManager.BossPilingModel.GetLevelIdAndHalfByInstId(e.Id), e = {
                        LevelId: e,
                        InGame: !0
                    }, UiManager_1.UiManager.OpenView("BossPilingBuffView", e))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.HKC]
        ]
    }
    OnStart() {
        super.OnStart(), this.InitChildType(44), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
            .RootItem), this.xap()
    }
    OnBeforeDestroy() {
        BattleUiControl_1.BattleUiControl.OffsetMissionAnchor(-1), this.SPe.Clear(), this.SPe = void 0, this
            .dSe(), super.OnBeforeDestroy()
    }
    ShowBattleVisibleChildView(e = !1) {
        this.Dap || super.ShowBattleVisibleChildView(e)
    }
    async OnShowAsyncImplementImplement() {
        let e = !0;
        var t = ModelManager_1.ModelManager.GameModeModel.InstanceDungeon,
            t = (t && ([, e] = ModelManager_1.ModelManager.BossPilingModel.GetLevelIdAndHalfByInstId(t.Id)),
                CommonParamById_1.configCommonParamById.GetFloatConfig(e ? "OffsetMissionUiOnBossPiling" :
                    "OffsetMissionUiOnBossPiling2"));
        BattleUiControl_1.BattleUiControl.OffsetMissionAnchor(t), 0 === this.Aap && (this.Aap = 1, await this
            .SPe.PlaySequenceAsync("Start", new CustomPromise_1.CustomPromise))
    }
    async OnHideAsyncImplementImplement() {
        0 !== this.Uap && !this.ParentLogic?.WaitToDestroy || (this.Uap = 1, await this.SPe?.PlaySequenceAsync(
            "Close", new CustomPromise_1.CustomPromise))
    }
    xap() {
        this.Dap || (ModelManager_1.ModelManager.GameModeModel.Loading ? (this.Dap = !0, EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)) : this.dZt())
    }
    dSe() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe) &&
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.WorldDoneAndCloseLoading, this.FWe)
    }
    dZt() {
        ModelManager_1.ModelManager.BattleUiModel.ChildViewData?.SetChildVisible(0, 44, !0), this
            .ShowBattleVisibleChildView()
    }
    StartShow() {
        this.RootItem?.bIsUIActive || (this.Aap = 0), this.xap()
    }
    EndShow() {
        this.Uap = 0, this.SetVisible(0, !1)
    }
}
exports.BossPilingTopItem = BossPilingTopItem;
//# sourceMappingURL=BossPilingTopItem.js.map
