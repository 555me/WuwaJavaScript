"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDifficultyItem = void 0;
const UE = require("ue"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FloroRanchController_1 = require("../../FloroRanchController"),
    FloroRanchDefine_1 = require("../../FloroRanchDefine");
class FloroRanchDifficultyItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.OnToggleCallBack = void 0, this.kqe = () => {
            this.OnToggleCallBack && this.OnToggleCallBack(this.Pe)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UISprite],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(t, e, i) {
        var r = (this.Pe = t)
            .Difficulty;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), FloroRanchDefine_1.floroRanchDifficultyTextId[r]),
            this.GetSprite(3)
            ?.SetUIActive(!t.IsUnLock), this.GetSprite(2)
            ?.SetUIActive(t.IsFinished), this.GetItem(4)
            ?.SetUIActive(t.HasRedDot)
    }
    SetToggleCallBack(t) {
        this.OnToggleCallBack = t
    }
    SetToggleState(t) {
        t = t ? 1 : 0;
        this.GetExtendToggle(0)
            .SetToggleState(t)
    }
    GetKey(t, e) {
        return t.Id
    }
    OnSelected(t) {
        this.SetToggleState(!0), this.GetItem(4)
            ?.SetUIActive(!1), this.Pe.HasRedDot && FloroRanchController_1.FloroRanchController
            .RequestSubDungeonRead(this.Pe.Id)
    }
    OnDeselected(t) {
        this.SetToggleState(!1)
    }
}
exports.FloroRanchDifficultyItem = FloroRanchDifficultyItem;
//# sourceMappingURL=FloroRanchDifficultyItem.js.map
