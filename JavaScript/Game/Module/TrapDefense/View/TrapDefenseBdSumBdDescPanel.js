"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseBdSumBdDescPanel = void 0;
const UE = require("ue"),
    Macro_1 = require("../../../../Core/Preprocessor/Macro"),
    GlobalData_1 = require("../../../GlobalData"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    TrapDefenseBdBuffItem_1 = require("./TrapDefenseBdBuffItem");
class TrapDefenseBdSumBdDescPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.BdData = void 0, this.LayoutBdBuff = void 0, this.CreateItemBdBuff = () => {
            var e = new TrapDefenseBdBuffItem_1.TrapDefenseBdBuffItem;
            return e.OnClickBuffItemCallback = this.OnClickBdBuffItem, e.CanExecuteChangeCallback = this
                .BdBuffCanExecuteChange, e
        }, this.OnClickBdBuffItem = e => {
            var t = e.GetBelongBdData(),
                r = e.Config.Quality,
                a = this.GetBdQualityShowNew(t, r);
            ModelManager_1.ModelManager.TrapDefenseModel?.OpenViewBdQuality(t.Id, r, a, e.Id)
        }, this.BdBuffCanExecuteChange = () => !1
    }
    async Init(e) {
        await this.CreateByActorAsync(e.GetOwner())
    }
    OnBeforeCreate() {}
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UILayoutBase],
            [6, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await super.OnBeforeStartAsync();
        var e = this.GetLayoutBase(5),
            t = this.GetItem(6)
            ?.GetOwner();
        this.LayoutBdBuff = new GenericLayout_1.GenericLayout(e, this.CreateItemBdBuff, t)
    }
    OnStart() {}
    OnBeforeShow() {}
    OnBeforeDestroy() {}
    UpdateData(e) {
        var t = !(this.BdData = e)
            .IsUnlockInTheUi();
        this.GetItem(1)
            ?.SetUIActive(t), this.GetItem(0)
            ?.SetUIActive(!t), t || (this.GetText(2)
                ?.ShowTextNew(e.Config.Name), this.GetText(3)
                ?.ShowTextNew(e.Config.Desc), this.UpdateGoldQualityBuffShow())
    }
    UpdateGoldQualityBuffShow() {
        var e = this.BdData.GetGoldQualityBuffDataList(),
            t = 0 < e.length;
        this.GetItem(4)
            ?.SetUIActive(t), t && this.LayoutBdBuff.RefreshByData(e)
    }
    GetBdQualityShowNew(e, t) {
        return !!ModelManager_1.ModelManager.TrapDefenseModel?.ViewModelBdSum.IsInstance && e
            .GetCurActiveQualityPool() === t
    }
}
exports.TrapDefenseBdSumBdDescPanel = TrapDefenseBdSumBdDescPanel;
//# sourceMappingURL=TrapDefenseBdSumBdDescPanel.js.map
