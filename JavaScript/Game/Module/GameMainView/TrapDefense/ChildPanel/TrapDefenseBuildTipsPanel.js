"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBuildTipsPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    BattleChildViewPanel_1 = require("../../../BattleUi/Views/BattleChildViewPanel/BattleChildViewPanel"),
    TowerDefenseEventController_1 = require("../../../TowerDefenseEvent/TowerDefenseEventController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    TrapDefenseRecyclePriceItem_1 = require("../ChildItem/TrapDefenseRecyclePriceItem"),
    TrapDefenseBattleDefine_1 = require("../TrapDefenseBattleDefine"),
    cannotPlaceTextMap = {
        [1]: "TowerDefense_Battle_Groundonly",
        2: "TowerDefense_Battle_Wallonly",
        4: "TowerDefense_Battle_Toponly"
    };
class TrapDefenseBuildTipsPanel extends BattleChildViewPanel_1.BattleChildViewPanel {
    constructor() {
        super(...arguments), this.IsInSelectBuild = !1, this.NeedShowBtnSequence = !1, this.E9 = 0, this.zju = !
            1, this.sJc = void 0, this.aJc = void 0, this.hJc = 0, this.uMd = void 0, this.Sequence = void 0,
            this.CostNumText = void 0, this.EnoughItem = void 0, this.NotEnoughItem = void 0, this.vK1 = e => {
                "CloseTip" === e ? this.GetItem(4)
                    ?.SetUIActive(!1) : "CloseDisable" === e ? this.GetItem(3)
                    ?.SetUIActive(!1) : "CloseWarn" === e && this.sJc?.SetUIActive(!1)
            }, this.x6u = (e, t) => {
                this.ljc && 0 === t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 10,
                        "触发旋转机关"), TowerDefenseEventController_1.TowerDefenseEventController
                    .ExecuteRotateTrap())
            }, this.D6u = (e, t) => {
                this.X$u && 0 === t && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("TowerDefenseBattle", 10,
                        "触发回收机关"), TowerDefenseEventController_1.TowerDefenseEventController
                    .ExecuteUnOccupyTrap())
            }
    }
    get Y$u() {
        return 0 < (1 & this.E9) && this.IsInSelectBuild
    }
    get X$u() {
        return 0 < (4 & this.E9)
    }
    get kJu() {
        return 0 < (8 & this.E9) && this.IsInSelectBuild
    }
    get ljc() {
        return 0 < (2 & this.E9) && this.Y$u
    }
    get sWc() {
        return 0 < (16 & this.E9) && this.IsInSelectBuild
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIText]
        ]
    }
    async InitializeAsync() {
        var e;
        Info_1.Info.IsInTouch() || (e = this.GetItem(2), this.uMd = new TrapDefenseRecyclePriceItem_1
                .TrapDefenseRecyclePriceItem, await this.uMd.CreateThenShowByResourceIdAsync("UiItem_CoinItem",
                    e)), this.CostNumText = this.GetText(5), this.EnoughItem = this.GetItem(7), this
            .NotEnoughItem = this.GetItem(8)
    }
    InitializeTemp() {
        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.Sequence
            .BindOnEndSequenceEvent(this.vK1), this.E9 = TowerDefenseEventController_1
            .TowerDefenseEventController.BuildTipsType, this.sJc = this.GetItem(9), this.aJc = this.GetText(10),
            this._Oe(), this.uzc(), this.GetItem(4)
            ?.SetUIActive(!1)
    }
    OnShowBattleChildViewPanel(e) {
        this.HQa()
    }
    OnHideBattleChildViewPanel() {
        this.jQa()
    }
    OnTickBattleChildViewPanel(e) {
        this.lJc() && this.uzc(), this.aVd()
    }
    OnBeforeDestroy() {
        this.Sequence.Clear()
    }
    HQa() {
        this.zju || (ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(
                InputMappingsDefine_1.actionMappings.塔防旋转, this.x6u), ControllerHolder_1.ControllerHolder
            .InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.塔防回收机关, this.D6u),
            this.zju = !0)
    }
    jQa() {
        this.zju && (ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(
                InputMappingsDefine_1.actionMappings.塔防旋转, this.x6u), ControllerHolder_1.ControllerHolder
            .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.塔防回收机关, this.D6u),
            this.zju = !1)
    }
    _Oe() {
        var e;
        this.Grd(), this.OJu(), Info_1.Info.IsInTouch() ? (this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1), this.GetItem(0)
            ?.SetUIActive(!1), this.NeedShowBtnSequence = !1) : (e = this.thd(), this.GetItem(1)
            ?.SetUIActive(this.ljc), this.GetItem(2)
            ?.SetUIActive(this.X$u), this.GetItem(0)
            ?.SetUIActive(e), (e = this.ljc || this.X$u || e) !== this.NeedShowBtnSequence && (this
                .NeedShowBtnSequence = e, this.ihd(e)))
    }
    u7u(e) {
        this.E9 !== e && (this.E9 = e, this._Oe())
    }
    thd() {
        return !Info_1.Info.IsInTouch() && !!this.Y$u && (!this.kJu || ModelManager_1.ModelManager
            .TrapDefenseModel.BattleData.IsPurificationItemEnough)
    }
    ihd(e) {
        e ? (this.Sequence.StopSequenceByKey("CloseBtn", !1, !0), this.Sequence.PlaySequencePurely(
            "StartBtn")) : (this.Sequence.StopSequenceByKey("StartBtn", !1, !0), this.Sequence
                .PlaySequencePurely("CloseBtn"))
    }
    OJu() {
        var e, t = this.GetItem(4),
            i = this.GetTexture(6);
        this.kJu ? (this.aVd(), (e = ModelManager_1.ModelManager.TrapDefenseModel?.BattleInventoryData
                .GetItemData(TrapDefenseBattleDefine_1.TRAPDEFENSE_PURIFICATION_ID)) && e.Icon && this
            .SetTextureByPath(e.Icon, i), this.Sequence.StopSequenceByKey("CloseTip", !1, !0), this.Sequence
            .PlayOrReplaySequenceByName("StartTip"), t?.SetUIActive(!0)) : (this.Sequence.StopSequenceByKey(
            "StartTip", !1, !0), this.Sequence.PlayOrReplaySequenceByName("CloseTip"))
    }
    aVd() {
        var e, t, i;
        this.kJu && (e = (i = ModelManager_1.ModelManager.TrapDefenseModel.BattleData)
            .IsPurificationItemEnough, t = i.GetCurrentPurificationItemCount(), i = i
            .GetPurificationItemConsume(), this.EnoughItem.SetUIActive(e), this.NotEnoughItem.SetUIActive(!
                e), e ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.CostNumText,
                "TowerDefense_Main_BdCostGreen_Text", t, i) : LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .CostNumText, "TowerDefense_Main_BdCostRed_Text", t, i))
    }
    Grd() {
        var e = this.GetItem(3);
        this.sWc ? (e?.SetUIActive(!0), this.Sequence.StopSequenceByKey("CloseDisable", !1, !0), this.Sequence
            .PlaySequencePurely("StartDisable")) : (this.Sequence.StopSequenceByKey("StartDisable", !1, !0),
            this.Sequence.PlaySequencePurely("CloseDisable"))
    }
    uzc() {
        var e;
        1 === this.hJc || 0 === this.hJc || 7 === this.hJc ? (this.Sequence.StopSequenceByKey("StartWarn", !1, !
            0), this.Sequence.PlaySequencePurely("CloseWarn")) : (2 === this.hJc || 3 === this.hJc || 4 ===
            this.hJc ? (e = TowerDefenseEventController_1.TowerDefenseEventController.RaycastResult,
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.aJc, cannotPlaceTextMap[e.PlacementType])) : 5 ===
            this.hJc ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.aJc, "TowerDefense_Battle_Numlimit") : 6 ===
            this.hJc && LguiUtil_1.LguiUtil.SetLocalTextNew(this.aJc, "TowerDefense_Battle_Coinlimit"), this
            .sJc?.SetUIActive(!0), this.Sequence.StopSequenceByKey("CloseWarn", !1, !0), this.Sequence
            .PlaySequencePurely("StartWarn"))
    }
    lJc() {
        let e = 0;
        var t;
        return this.sWc ? (t = TowerDefenseEventController_1.TowerDefenseEventController.RaycastResult)
            .IsInvalidPlacement ? 1 === t.PlacementType ? e = 2 : 2 === t.PlacementType ? e = 3 : 4 === t
            .PlacementType && (e = 4) : e = ModelManager_1.ModelManager.TowerDefenseEventModel
            .HasPlaceToBuildTrap() ? TowerDefenseEventController_1.TowerDefenseEventController
            .IsEnoughGoldToBuildTrap() ? 1 : 6 : 5 : this.IsInSelectBuild || (e = 7), e !== this.hJc && (this
                .hJc = e, !0)
    }
    SetRecyclePrice(e) {
        this.uMd && this.uMd.UpdatePrice(e)
    }
    SetTipsType(e) {
        this.u7u(e)
    }
    ResetCannotMode() {
        this.hJc = 0
    }
    SetIsInSelectBuild(e) {
        this.IsInSelectBuild = e, this._Oe()
    }
}
exports.TrapDefenseBuildTipsPanel = TrapDefenseBuildTipsPanel;
//# sourceMappingURL=TrapDefenseBuildTipsPanel.js.map
