"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleBreachSuccessView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    StarItem_1 = require("../View/StarItem");
class RoleBreachSuccessView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.rIm = void 0, this.SuccessStarItem = void 0, this.StarLayout =
            void 0, this.StarList = [], this.OnMaskClickInternal = () => {
                this.rIm?.()
            }, this.vke = () => {
                return new StarItem_1.StarItem
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIButtonComponent],
            [0, UE.UIHorizontalLayout],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.OnMaskClickInternal]
        ]
    }
    async OnBeforeStartAsync() {
        var e, t, i, r = this.OpenParam;
        r ? (this.dFe = r.RoleDataId, this.rIm = r.OnMaskClick, e = (r = ModelManager_1.ModelManager.RoleModel
                    .GetRoleInstanceById(this.dFe)
                    .GetLevelData())
                .GetBreachLevel(), t = r.GetMaxBreachLevel(), i = r.GetLevel(), r = r.GetCurrentMaxLevel(), this
                .GetText(2)
                .SetText(i.toString()), this.GetText(3)
                .SetText(r.toString()), this.StarLayout = new GenericLayout_1.GenericLayout(this
                    .GetHorizontalLayout(0), this.vke), await this.UpdateStar(e, t)) : Log_1.Log.CheckError() &&
            Log_1.Log.Error("Role", 78, "RoleBreachSuccessView OpenParam is not valid")
    }
    OnAfterPlayStartSequence() {
        this.SuccessStarItem?.PlayActiveSequence()
    }
    async UpdateStar(e, t) {
        var i = e - 1;
        if (!(i < 0)) {
            var r = new Array(t);
            for (let e = 0; e < t; ++e) {
                var s = {
                    StarOnActive: e < i,
                    StarOffActive: e >= i,
                    StarNextActive: !1,
                    StarLoopActive: !1,
                    PlayLoopSequence: !1,
                    PlayActivateSequence: !1
                };
                r[e] = s
            }
            await this.StarLayout.RefreshByDataAsync(r), this.SuccessStarItem = this.StarLayout
                .GetLayoutItemByIndex(i)
        }
    }
}
exports.RoleBreachSuccessView = RoleBreachSuccessView;
//# sourceMappingURL=RoleBreachSuccessView.js.map
