"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManagerConfigNewSettingItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout");
class PhantomManagerConfigNewSettingItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurData = void 0, this.MKi = void 0, this.Bqe = () =>
            new PhantomManagerConfigNewPropItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIGridLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.MKi = new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.Bqe)
    }
    Refresh(e, t, r) {
        this.CurData = e, this.GetText(0)
            ?.SetText("COST" + e.Cost), this.GetText(1)
            ?.SetText("" + e.Count);
        var i, s = [];
        for ([, i] of ModelManager_1.ModelManager.PhantomBattleModel
            .GetPhantomMainPropItemRefineAvailableIdList(e.ItemId)
            .entries()) {
            var o = ConfigManager_1.ConfigManager.PhantomBattleConfig.GetPhantomMainPropertyItemId(i),
                o = {
                    FetterId: e.FetterId,
                    Cost: e.Cost,
                    MainPropId: o.PropId,
                    IsEdit: e.IsEdit
                };
            s.push(o)
        }
        this.MKi.RefreshByData(s, void 0, !0)
    }
    RefreshState(e, t = !1) {
        for (const r of this.MKi.GetLayoutItemList()) r.RefreshState(e, t)
    }
}
exports.PhantomManagerConfigNewSettingItem = PhantomManagerConfigNewSettingItem;
class PhantomManagerConfigNewPropItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.CurData = void 0, this.LevelSequence = void 0, this.CurState = 0, this.tlC =
            e => {
                var t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
                0 === e ? (t.SetPropCurrentState(this.CurData, 0, !0), this.CurState = 0) : (0 === t
                    .GetPropCurrentState(this.CurData) ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("PhantomProject_ModifyPlan_Des_3") :
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "PhantomProject_ModifyPlan_Des_5"), this.GetExtendToggle(8)
                    ?.SetToggleState(0), t.SetPropCurrentState(this.CurData, 2, !0), this.CurState = 2)
            }, this.cUu = e => {
                var t = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData();
                0 === e ? (t.SetPropCurrentState(this.CurData, 0, !0), this.CurState = 0) : (0 === t
                    .GetPropCurrentState(this.CurData) ? ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("PhantomProject_ModifyPlan_Des_2") :
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "PhantomProject_ModifyPlan_Des_4"), this.GetExtendToggle(7)
                    ?.SetToggleState(0), t.SetPropCurrentState(this.CurData, 1, !0), this.CurState = 1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UISprite],
            [5, UE.UISprite],
            [6, UE.UIItem],
            [7, UE.UIExtendToggle],
            [8, UE.UIExtendToggle]
        ]
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this
            .GetExtendToggle(7)
            ?.OnStateChange.Add(this.tlC), this.GetExtendToggle(8)
            .OnStateChange.Add(this.cUu)
    }
    Refresh(e, t, r) {
        var i = ConfigManager_1.ConfigManager.PropertyIndexConfig.GetPropertyIndexInfo(e.MainPropId),
            s = (this.CurData = e, this.GetText(2)
                .ShowTextNew(i.Name), this.GetTexture(1));
        this.SetTextureByPath(i.Icon, s), this.RefreshState(e.IsEdit)
    }
    RefreshState(e, t = !1) {
        this.GetButton(0)
            ?.SetSelfInteractive(e), this.GetItem(3)
            ?.SetUIActive(!e), this.GetItem(6)
            ?.SetUIActive(e);
        var r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomConfigData()
            .GetPropCurrentState(this.CurData);
        t && r !== this.CurState && this.LevelSequence?.PlayOrReplaySequenceByName("Refresh"), this.CurState =
            r, e ? (t = 1 === r ? 1 : 0, e = 2 === r ? 1 : 0, this.GetExtendToggle(8)
                ?.SetToggleState(t), this.GetExtendToggle(7)
                ?.SetToggleState(e)) : (this.GetSprite(4)
                ?.SetUIActive(1 === r), this.GetSprite(5)
                ?.SetUIActive(2 === r))
    }
}
//# sourceMappingURL=PhantomManagerConfigNewSettingItem.js.map
