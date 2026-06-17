"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRaceItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchRaceItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.HAu = void 0, this.hDp = 0, this.kqe = () => {
            var e = {
                SubDungeonData: this.HAu,
                ActivityDataType: this.hDp
            };
            UiManager_1.UiManager.OpenView("FloroRanchRaceSelectView", e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UISprite],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    Refresh(e, t, i) {
        this.HAu = e.SubDungeonData, this.hDp = e.ActivityDataType;
        var r = this.HAu.RaceList,
            s = e.RaceId;
        if (this.GetSprite(1)
            ?.SetUIActive(0 === s), 0 === s) {
            this.GetSprite(3)
                ?.SetUIActive(!1), this.GetTexture(2)
                ?.SetUIActive(!1);
            const a = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(e.ActivityDataType);
            void this.GetItem(4)
                ?.SetUIActive(a?.IsOtherRaceHasRedDot(r) ?? !1)
        } else {
            r = r.includes(s), r = (this.GetSprite(3)
                ?.SetUIActive(r), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRaceData(s));
            this.GetTexture(2)
                ?.SetUIActive(!0), this.SetTextureByPath(r.Icon, this.GetTexture(2));
            const a = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(e.ActivityDataType);
            this.GetItem(4)
                ?.SetUIActive(a?.IsRaceItemHasRedDot(e.RaceId) ?? !1)
        }
    }
}
exports.FloroRanchRaceItem = FloroRanchRaceItem;
//# sourceMappingURL=FloroRanchRaceItem.js.map
