"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseResultInfoItem = exports.TrapDefensePauseView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class TrapDefensePauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Layout = void 0, this.BtnBuff = void 0, this.BtnMonster = void 0, this
            .BtnSave = void 0, this.BtnEnd = void 0, this.I5t = () => {
                this.CloseMe()
            }, this.wXu = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.OpenViewKeySetting()
            }, this.Os_ = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstIsRogue() && ModelManager_1.ModelManager
                    .TrapDefenseModel.OpenViewBdSum()
            }, this.LXu = () => {
                ModelManager_1.ModelManager.TrapDefenseModel?.OpenViewMonster(void 0, 1)
            }, this.AXu = () => {
                ModelManager_1.ModelManager.TrapDefenseModel.GetCurInstToLevelData()
                    .Config.IsCanSave && (ModelManager_1.ModelManager.TrapDefenseModel.NeedOpenMainView = !0,
                        ControllerHolder_1.ControllerHolder.TrapDefenseController
                        .RequestTrapDefenseChallengeQuit(!1))
            }, this.PXu = () => {
                ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseChallengeQuit(!0)
                    .then(e => {
                        e && this.CloseMe()
                    })
            }, this.Bqe = () => new TrapDefenseResultInfoItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.I5t],
            [1, this.wXu]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            e = (this.BtnBuff = new TrapDefenseResultInfoBtn, this.BtnBuff.ClickCb = this.Os_, e.push(this
                    .BtnBuff.CreateThenShowByActorAsync(this.GetItem(5)
                        .GetOwner())), this.BtnMonster = new TrapDefenseResultInfoBtn, this.BtnMonster.ClickCb =
                this.LXu, e.push(this.BtnMonster.CreateThenShowByActorAsync(this.GetItem(6)
                    .GetOwner())), this.BtnSave = new TrapDefenseResultInfoBtn, this.BtnSave.ClickCb = this.AXu,
                e.push(this.BtnSave.CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner())), this.BtnEnd = new TrapDefenseResultInfoBtn, this.BtnEnd.ClickCb = this.PXu, e
                .push(this.BtnEnd.CreateThenShowByActorAsync(this.GetItem(8)
                    .GetOwner())), await Promise.all(e), this.BtnBuff.SetUiActive(ModelManager_1.ModelManager
                    .TrapDefenseModel.GetCurInstIsRogue()), ModelManager_1.ModelManager.TrapDefenseModel
                .GetCurInstToLevelData());
        this.BtnSave.SetUiActive(e.Config.IsCanSave)
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.Bqe, this.GetItem(3)
                .GetOwner()), this.GetText(4)
            ?.SetText("0");
        var e = [],
            e = (e.push({
                    Type: 0
                }), e.push({
                    Type: 1
                }), this.Layout.RefreshByData(e, void 0, !0), ModelManager_1.ModelManager.TrapDefenseModel
                .GetCurInstToLevelData()),
            e = e.Config.NeedStarWhenPause;
        this.GetItem(9)
            ?.SetUIActive(e), e && ControllerHolder_1.ControllerHolder.TrapDefenseController
            .RequestTrapDefenseCurChallengeInfo()
            .then(e => {
                this.GetText(4)
                    ?.SetText("" + e)
            })
    }
    OnBeforeDestroy() {
        this.BtnBuff = void 0, this.BtnMonster = void 0, this.BtnSave = void 0, this.BtnEnd = void 0
    }
}
exports.TrapDefensePauseView = TrapDefensePauseView;
class TrapDefenseResultInfoBtn extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ClickCb = void 0, this.jYe = () => {
            this.ClickCb && this.ClickCb()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.jYe]
        ]
    }
}
class TrapDefenseResultInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Data = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UISprite]
        ]
    }
    Refresh(e, t, s) {
        var i, r = (this.Data = e)
            .Type;
        0 === r ? (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
            "TrapDefenseResultHealth"), this.SetSpriteByPath(i, this.GetSprite(0), !1), this.GetSprite(3)
            ?.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "TowerDefense_HomeHp_Text"), i = e.Value ?? ModelManager_1.ModelManager.TrapDefenseModel
            .BattleData.GetHealth(), this.GetText(2)
            ?.SetText("" + i)) : (i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                "TrapDefenseResultBatch"), this.SetSpriteByPath(i, this.GetSprite(0), !1), this.GetSprite(3)
            ?.SetUIActive(!1), i = e.Value ?? ModelManager_1.ModelManager.TrapDefenseModel.BattleData
            .GetBatch(), r = 1 === r ? "TowerDefense_WaveCurCount_Text" : "TowerDefense_WaveCount_Text",
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), r), 3 !== ModelManager_1.ModelManager
            .TrapDefenseModel.GetCurInstToLevelData()
            .Config.ModeType ? (r = e.MaxBatch ?? ModelManager_1.ModelManager.TrapDefenseModel.BattleData
                .GetMaxBatch(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2),
                    "TowerDefense_ESC_WaveCountNum_Text", i, r)) : this.GetText(2)
            ?.SetText("" + i))
    }
}
exports.TrapDefenseResultInfoItem = TrapDefenseResultInfoItem;
//# sourceMappingURL=TrapDefensePauseView.js.map
