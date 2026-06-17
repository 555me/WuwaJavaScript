"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffSubView = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder"),
    ActivitySubViewBase_1 = require("../../Activity/View/SubView/ActivitySubViewBase"),
    ActivitySubViewGeneralInfo_1 = require("../../Activity/View/SubView/ActivitySubViewGeneralInfo"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class SheriffSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.ActivityBaseData = void 0, this.t4f = new ActivitySubViewGeneralInfo_1
            .ActivitySubViewGeneralInfo, this.jho = () => {
                UiManager_1.UiManager.OpenView("SheriffShopView")
            }, this.tWt = () => {
                ActivityControllerHolder_1.ActivityControllerHolder.SheriffController?.OpenSheriffMap()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.jho]
        ]
    }
    async OnBeforeStartAsync() {
        this.t4f.SetData(this.ActivityBaseData), await Promise.all([this.t4f.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner())])
    }
    OnStart() {
        this._Qm(), this.G_l()
    }
    OnRefreshView() {
        this._Qm(), this.G_l()
    }
    _Qm() {
        var {
            Spent: i,
            AllNum: e
        } = ModelManager_1.ModelManager.SheriffModel.GetShopGoodsPriceInfo();
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(2), "Sheriff_Shop_2", i, e)
    }
    G_l() {
        this.t4f.SetClickFunc(this.tWt), this.t4f.SetBtnText("Activity_110600001_Go")
    }
}
exports.SheriffSubView = SheriffSubView;
//# sourceMappingURL=SheriffSubView.js.map
