"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRaceItem = void 0;
const UE = require("ue"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class FloroRanchRaceItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.HAu = void 0, this.kqe = () => {
            UiManager_1.UiManager.OpenView("FloroRanchRaceSelectView", this.HAu)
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
    Refresh(e, r, t) {
        this.HAu = e.SubDungeonData;
        var a, i = this.HAu.RaceList,
            o = e.RaceId;
        this.GetSprite(1)?.SetUIActive(0 === o), 0 === o ? (this.GetSprite(3)?.SetUIActive(!1), this.GetTexture(2)?.SetUIActive(!1), a = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData(), this.GetItem(4)?.SetUIActive(a.IsOtherRaceHasRedDot(i))) : (a = i.includes(o), this.GetSprite(3)?.SetUIActive(a), i = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().GetFloroRanchRaceData(o), this.GetTexture(2)?.SetUIActive(!0), this.SetTextureByPath(i.Icon, this.GetTexture(2)), a = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.FloroRanchRaceRedDot) ?? new Set, this.GetItem(4)?.SetUIActive(!a.has(e.RaceId)))
    }
}
exports.FloroRanchRaceItem = FloroRanchRaceItem;
//# sourceMappingURL=FloroRanchRaceItem.js.map