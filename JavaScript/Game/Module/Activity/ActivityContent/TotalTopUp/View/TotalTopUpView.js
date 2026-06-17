"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TotalTopUpView = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    TotalTopUpDefine_1 = require("../TotalTopUpDefine"),
    TotalTopUpPageProgressPanel_1 = require("./TotalTopUpPageProgressPanel"),
    TotalTopUpPageRewardItem_1 = require("./TotalTopUpPageRewardItem"),
    TotalTopUpPageTitlePanel_1 = require("./TotalTopUpPageTitlePanel"),
    rewardNodes = [8, 0, 1, 2, 3, 4, 5, 6, 7];
class TotalTopUpView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.vBg = [], this.S9a = void 0, this._s1 = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        for (const s of rewardNodes) {
            var t = new TotalTopUpPageRewardItem_1.TotalTopUpPageRewardItem,
                i = (this.vBg.push(t), this.GetItem(s)
                    ?.GetOwner()),
                t = t.CreateByActorAsync(i);
            e.push(t)
        }
        this.S9a = new TotalTopUpPageProgressPanel_1.TotalTopUpPageProgressPanel;
        var o = this.S9a.CreateByActorAsync(this.GetItem(10)
                .GetOwner()),
            o = (e.push(o), this._s1 = new TotalTopUpPageTitlePanel_1.TotalTopUpPageTitlePanel, this._s1
                .CreateByActorAsync(this.GetItem(9)
                    .GetOwner()));
        e.push(o), await Promise.all(e);
        for (const a of this.vBg) a.SetUiActive(!0);
        this.S9a.SetUiActive(!0), this._s1.SetUiActive(!0)
    }
    OnStart() {
        var e = this.ActivityBaseData;
        this.bl(e)
    }
    bl(e) {
        var t = e.PageViewModel;
        for (let e = 0; e < this.vBg.length; e++) {
            var i = this.vBg[e],
                o = t.RewardViewModels[e];
            o && i.Refresh(o)
        }
        this.S9a?.Refresh(t)
    }
    OnRefreshView() {
        TotalTopUpDefine_1.TotalTopUpUtil.Debug("TotalTopUpView刷新");
        var e = this.ActivityBaseData;
        this.bl(e)
    }
    OnTimer() {
        var e = this.ActivityBaseData,
            t = TimeUtil_1.TimeUtil.GetServerTime(),
            e = e.EndOpenTime - t;
        this._s1?.RefreshTime(e)
    }
}
exports.TotalTopUpView = TotalTopUpView;
//# sourceMappingURL=TotalTopUpView.js.map
