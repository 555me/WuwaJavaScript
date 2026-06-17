"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingLevelDescItem = void 0;
const UE = require("ue"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class BossPilingLevelDescItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OnClickedCb = void 0, this.IsFirstLevel = !0, this.yXu = () => {
            this.OnClickedCb && this.OnClickedCb(this.IsFirstLevel)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIButtonComponent],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText]
        ], this.BtnBindInfo = [
            [1, this.yXu]
        ]
    }
    Refresh(i, t, s) {
        this.IsFirstLevel = i.IsFirstLevel;
        const e = i.IsFirstLevel ? "BossPilingActivity_DungeonDetail05" : "BossPilingActivity_DungeonDetail07";
        this.GetText(0)
            ?.ShowTextNew(e), this.GetText(2)
            ?.ShowTextNew(i.LevelMechanism);
        var l = PublicUtil_1.PublicUtil.GetConfigTextByKey("BossPilingActivity_DungeonDetail17");
        if (StringUtils_1.StringUtils.IsBlank(i.MonsterDesc)) {
            this.GetText(5)
                ?.SetUIActive(!1);
            const e = PublicUtil_1.PublicUtil.GetConfigTextByKey("BossPilingActivity_DungeonDetail09");
            this.GetText(3)
                ?.SetText(e + ": " + l)
        } else this.GetText(5)
            ?.SetUIActive(!0), this.GetText(5)
            ?.ShowTextNew(i.MonsterDesc), this.GetText(3)
            ?.ShowTextNew("BossPilingActivity_DungeonDetail09");
        if (StringUtils_1.StringUtils.IsBlank(i.LevelDesc)) {
            this.GetText(6)
                ?.SetUIActive(!1);
            const e = PublicUtil_1.PublicUtil.GetConfigTextByKey("BossPilingActivity_DungeonDetail10");
            this.GetText(4)
                ?.SetText("" + e + l)
        } else this.GetText(6)
            ?.SetUIActive(!0), this.GetText(6)
            ?.ShowTextNew(i.LevelDesc), this.GetText(4)
            ?.ShowTextNew("BossPilingActivity_DungeonDetail10")
    }
}
exports.BossPilingLevelDescItem = BossPilingLevelDescItem;
//# sourceMappingURL=BossPilingLevelDescItem.js.map
