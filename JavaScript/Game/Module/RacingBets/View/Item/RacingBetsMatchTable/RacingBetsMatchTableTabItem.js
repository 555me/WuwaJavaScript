"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsMatchTableTabItem = void 0;
const UE = require("ue"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil");
class RacingBetsMatchTableTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.VkC = 1, this.OnToggleCallBack = void 0, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.VkC)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        this.VkC = e;
        var e = ConfigManager_1.ConfigManager.RacingBetsConfig.GetMatchTableConfigById(e),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name), e.GroupMatchList),
            r = [];
        let s = 0,
            a = 0;
        for (const g of e) {
            var o = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsGroupMatchData(g),
                [o, n] = (r.push(...o.GetLegMatchList()
                    .map(e => e.Id)), o.GetTimeRange());
            (0 === s || o < s) && (s = o), (0 === a || n > a) && (a = n)
        }
        var e = TimeUtil_1.TimeUtil.DateFormat6String(s),
            l = TimeUtil_1.TimeUtil.DateFormat6String(a);
        e === l ? this.GetText(2)
            ?.SetText(e) : this.GetText(2)
            ?.SetText(e + "-" + l);
        e = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData()
            .GetCurLegMatchData();
        e && (l = r.includes(e.Id), this.GetItem(3)
            ?.SetUIActive(l))
    }
    SetToggleState(e) {
        e = e ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(e)
    }
    OnSelected(e) {
        this.SetToggleState(!0)
    }
    OnDeselected(e) {
        this.SetToggleState(!1)
    }
    GetKey(e, t) {
        return e
    }
}
exports.RacingBetsMatchTableTabItem = RacingBetsMatchTableTabItem;
//# sourceMappingURL=RacingBetsMatchTableTabItem.js.map
