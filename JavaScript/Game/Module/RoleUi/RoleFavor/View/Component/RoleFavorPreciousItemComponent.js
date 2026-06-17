"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleFavorPreciousItemComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    RoleFavorViewComponentBase_1 = require("./RoleFavorViewComponentBase"),
    GRAY_COLOR = "8F8F8FFF",
    NORMAL_COLOR = "FFFFFFFF";
class RoleFavorPreciousItemComponent extends RoleFavorViewComponentBase_1.RoleFavorViewComponentBase {
    constructor() {
        super(...arguments), this.Muo = void 0, this.xbt = void 0, this.fuo = void 0, this.puo = void 0, this
            .vuo = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UINiagara],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnBeforeDestroy() {
        this.Muo = void 0, this.xbt = void 0, this.fuo = void 0, this.puo = void 0, this.vuo = void 0
    }
    OnSetData(t) {
        4 !== t.FavorContentType ? Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "不支持的好感度类型", [
            "favorTabType", t.FavorContentType
        ]) : this.Muo = t.ConfigData
    }
    OnRefreshView() {
        this.Muo && (this.xbt = this.GetTexture(0), this.fuo = this.GetItem(2), this.puo = this.GetItem(3), this
            .vuo = this.GetItem(4), this.SetTextureByPath(this.Muo.Pic, this.xbt))
    }
    SetLockState(t) {
        t ? this.xbt.SetColor(UE.Color.FromHex(GRAY_COLOR)) : this.xbt.SetColor(UE.Color.FromHex(NORMAL_COLOR)),
            this.xbt.SetUIActive(!t), this.fuo.SetUIActive(!1), this.puo.SetUIActive(!1), this.vuo.SetUIActive(!
                1)
    }
}
exports.RoleFavorPreciousItemComponent = RoleFavorPreciousItemComponent;
//# sourceMappingURL=RoleFavorPreciousItemComponent.js.map
