"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AreaSwitchGroupItem = void 0;
const UE = require("ue"),
    MotorRoleCategoryById_1 = require("../../../../Core/Define/ConfigQuery/MotorRoleCategoryById"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil");
class AreaSwitchGroupItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xof = [], this.Bof = 0, this.OnSwitchCallBack = void 0, this.kof = () => {
            this.Bof--, this.Bof < 0 && (this.Bof = this.xof.length - 1), this.bl()
        }, this.hrd = () => {
            this.Bof++, this.Bof >= this.xof.length && (this.Bof = 0), this.bl()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [2, this.kof],
            [3, this.hrd]
        ]
    }
    RefreshAreaList(t, i) {
        t = (this.xof = t).indexOf(i);
        this.Bof = 0 <= t ? t : 0, this.bl()
    }
    bl() {
        var t = this.xof[this.Bof],
            i = MotorRoleCategoryById_1.configMotorRoleCategoryById.GetConfig(t);
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i.RegionName), this.SetSpriteByPath(i.Icon, this.GetSprite(0), !1), this.OnSwitchCallBack?.(t))
    }
}
exports.AreaSwitchGroupItem = AreaSwitchGroupItem;
//# sourceMappingURL=AreaSwitchGroupItem.js.map